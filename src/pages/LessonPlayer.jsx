import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, Clock, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { courses, lessons } from '../mockData';

const LessonPlayer = () => {
  const { courseId } = useParams();
  const course = courses.find(c => c.id === parseInt(courseId));
  const courseLessons = lessons.filter(l => l.courseId === parseInt(courseId));
  
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showCurriculum, setShowCurriculum] = useState(true);
  
  const currentLesson = courseLessons[currentLessonIndex];
  const progress = ((currentLessonIndex + 1) / courseLessons.length) * 100;

  if (!course || !currentLesson) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Course not found</h2>
          <Link to="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleNext = () => {
    if (currentLessonIndex < courseLessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevious = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleLessonSelect = (index) => {
    setCurrentLessonIndex(index);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-bold">{course.title}</h1>
                <p className="text-sm text-gray-600">{currentLesson.title}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:block text-sm text-gray-600">
                {currentLessonIndex + 1} of {courseLessons.length} lessons
              </div>
              <div className="w-32">
                <Progress value={progress} className="h-2" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Curriculum Sidebar */}
          <div className={`lg:col-span-1 ${showCurriculum ? 'block' : 'hidden lg:block'}`}>
            <Card className="border-0 shadow-sm sticky top-32">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold">Course Content</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                    onClick={() => setShowCurriculum(!showCurriculum)}
                  >
                    {showCurriculum ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </Button>
                </div>
                <div className="space-y-2 max-h-[calc(100vh-250px)] overflow-y-auto">
                  {courseLessons.map((lesson, index) => (
                    <button
                      key={lesson.id}
                      onClick={() => handleLessonSelect(index)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        currentLessonIndex === index
                          ? 'bg-purple-50 border-2 border-purple-600'
                          : 'hover:bg-gray-50 border-2 border-transparent'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        {lesson.completed ? (
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 ${
                            currentLessonIndex === index ? 'border-purple-600' : 'border-gray-300'
                          }`} />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className={`text-sm font-medium line-clamp-2 ${
                            currentLessonIndex === index ? 'text-purple-600' : 'text-gray-900'
                          }`}>
                            {lesson.title}
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="secondary" className="text-xs">{lesson.type}</Badge>
                            <span className="text-xs text-gray-500">{lesson.duration}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="border-0 shadow-sm mb-6">
              <CardContent className="p-0">
                {currentLesson.type === 'video' ? (
                  <div className="aspect-video bg-black rounded-t-lg overflow-hidden">
                    <iframe
                      src={currentLesson.videoUrl}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title={currentLesson.title}
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 rounded-t-lg flex items-center justify-center">
                    <div className="text-center">
                      <BookOpen className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-purple-600 mb-2">Quiz Time!</h3>
                      <p className="text-gray-600">Test your knowledge with {currentLesson.questions} questions</p>
                      <Link to={`/quiz/${courseId}`}>
                        <Button className="mt-4 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white">
                          Start Quiz
                        </Button>
                      </Link>
                    </div>
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold">{currentLesson.title}</h2>
                    <Badge className={currentLesson.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}>
                      {currentLesson.completed ? 'Completed' : 'In Progress'}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-6">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{currentLesson.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{currentLesson.type === 'video' ? 'Video Lesson' : 'Practice Quiz'}</span>
                    </div>
                  </div>

                  <div className="prose max-w-none">
                    <h3>Lesson Overview</h3>
                    <p>
                      This lesson covers essential concepts and provides in-depth explanations with practical examples.
                      Make sure to take notes and practice the concepts presented in this lesson.
                    </p>
                    
                    {currentLesson.type === 'video' && (
                      <>
                        <h3>Key Takeaways</h3>
                        <ul>
                          <li>Understand the fundamental concepts</li>
                          <li>Learn through practical examples</li>
                          <li>Apply knowledge to solve problems</li>
                          <li>Build strong foundation for advanced topics</li>
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                onClick={handlePrevious}
                disabled={currentLessonIndex === 0}
                variant="outline"
                className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Previous Lesson
              </Button>
              
              {currentLessonIndex === courseLessons.length - 1 ? (
                <Link to="/dashboard">
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white">
                    Complete Course
                    <CheckCircle className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              ) : (
                <Button
                  onClick={handleNext}
                  className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white"
                >
                  Next Lesson
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonPlayer;
