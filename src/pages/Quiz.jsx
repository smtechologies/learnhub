import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Award, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { quizzes, courses } from '../mockData';

const Quiz = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const quiz = quizzes.find(q => q.courseId === parseInt(courseId));
  const course = courses.find(c => c.id === parseInt(courseId));
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  if (!quiz || !course) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Quiz not found</h2>
          <Link to="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  const handleAnswerSelect = (index) => {
    if (!showResult) {
      setSelectedAnswer(index);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      setShowResult(true);
      setAnswers([...answers, { questionId: question.id, answer: selectedAnswer, correct: selectedAnswer === question.correctAnswer }]);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const calculateScore = () => {
    const correctAnswers = answers.filter(a => a.correct).length;
    return Math.round((correctAnswers / quiz.questions.length) * 100);
  };

  if (quizCompleted) {
    const score = calculateScore();
    const passed = score >= 70;

    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="border-0 shadow-xl">
            <CardContent className="p-8 text-center">
              <div className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center ${
                passed ? 'bg-green-100' : 'bg-orange-100'
              }`}>
                <Award className={`w-12 h-12 ${passed ? 'text-green-600' : 'text-orange-600'}`} />
              </div>
              
              <h1 className="text-3xl font-bold mb-4">
                {passed ? 'Congratulations!' : 'Good Effort!'}
              </h1>
              
              <p className="text-gray-600 text-lg mb-8">
                {passed
                  ? 'You have successfully completed the quiz!'
                  : 'Keep practicing to improve your score.'}
              </p>
              
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-8">
                <div className="text-6xl font-bold text-purple-600 mb-2">{score}%</div>
                <div className="text-gray-600">Your Score</div>
                <div className="mt-4 text-sm text-gray-600">
                  {answers.filter(a => a.correct).length} out of {quiz.questions.length} correct
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={() => navigate(`/lesson/${courseId}`)}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white"
                >
                  Continue Learning
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button
                  onClick={() => {
                    setCurrentQuestion(0);
                    setSelectedAnswer(null);
                    setAnswers([]);
                    setShowResult(false);
                    setQuizCompleted(false);
                  }}
                  variant="outline"
                  className="w-full border-2 border-purple-600 text-purple-600 hover:bg-purple-50"
                >
                  Retake Quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to={`/lesson/${courseId}`}>
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Course
            </Button>
          </Link>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold">{quiz.title}</h1>
              <p className="text-gray-600 mt-1">{course.title}</p>
            </div>
            <Badge className="bg-purple-100 text-purple-600 text-lg px-4 py-2">
              {currentQuestion + 1} / {quiz.questions.length}
            </Badge>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Question Card */}
        <Card className="border-0 shadow-xl mb-6">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-8">{question.question}</h2>
            
            <div className="space-y-4">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correctAnswer;
                const showCorrect = showResult && isCorrect;
                const showIncorrect = showResult && isSelected && !isCorrect;

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={`w-full p-6 rounded-xl text-left transition-all border-2 ${
                      showCorrect
                        ? 'border-green-500 bg-green-50'
                        : showIncorrect
                        ? 'border-red-500 bg-red-50'
                        : isSelected
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                    } ${showResult ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          showCorrect
                            ? 'bg-green-500 text-white'
                            : showIncorrect
                            ? 'bg-red-500 text-white'
                            : isSelected
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span className={`text-lg ${
                          showCorrect || showIncorrect ? 'font-semibold' : ''
                        }`}>
                          {option}
                        </span>
                      </div>
                      {showCorrect && <CheckCircle className="w-6 h-6 text-green-500" />}
                      {showIncorrect && <XCircle className="w-6 h-6 text-red-500" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {showResult && (
              <div className={`mt-6 p-6 rounded-xl ${
                selectedAnswer === question.correctAnswer ? 'bg-green-50 border-2 border-green-200' : 'bg-blue-50 border-2 border-blue-200'
              }`}>
                <div className="flex items-start space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    selectedAnswer === question.correctAnswer ? 'bg-green-500' : 'bg-blue-500'
                  }`}>
                    {selectedAnswer === question.correctAnswer ? (
                      <CheckCircle className="w-4 h-4 text-white" />
                    ) : (
                      <span className="text-white text-xs font-bold">i</span>
                    )}
                  </div>
                  <div>
                    <div className="font-semibold mb-1">
                      {selectedAnswer === question.correctAnswer ? 'Correct!' : 'Explanation'}
                    </div>
                    <div className="text-sm text-gray-700">{question.explanation}</div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4">
          {!showResult ? (
            <Button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white disabled:opacity-50 disabled:cursor-not-allowed px-8"
            >
              Submit Answer
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white px-8"
            >
              {currentQuestion < quiz.questions.length - 1 ? 'Next Question' : 'Complete Quiz'}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
