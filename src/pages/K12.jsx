import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Sparkles, Trophy, Users, ArrowRight, CheckCircle, Star, Brain } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import CourseCard from '../components/CourseCard';
import { courses } from '../mockData';

const K12 = () => {
  const k12Courses = courses.filter(c => c.category === 'K-12 Education');

  const grades = [
    { grade: 'Class 6-8', subjects: 'Math, Science, English', students: '50,000+', icon: BookOpen },
    { grade: 'Class 9-10', subjects: 'Math, Science, Social Science', students: '75,000+', icon: Brain },
    { grade: 'Class 11-12', subjects: 'PCM, PCB, Commerce', students: '60,000+', icon: Trophy },
  ];

  const features = [
    {
      title: 'Interactive Learning',
      description: 'Engaging animations and visual concepts',
      icon: Sparkles,
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: 'NCERT Aligned',
      description: 'Complete curriculum coverage as per CBSE',
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Practice Tests',
      description: 'Regular assessments and chapter tests',
      icon: Trophy,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Doubt Support',
      description: '24/7 doubt clearing by expert teachers',
      icon: Users,
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const subjects = [
    { name: 'Mathematics', icon: '📐', courses: 45, color: 'bg-blue-100 text-blue-600' },
    { name: 'Science', icon: '🔬', courses: 38, color: 'bg-green-100 text-green-600' },
    { name: 'English', icon: '📚', courses: 32, color: 'bg-purple-100 text-purple-600' },
    { name: 'Social Science', icon: '🌍', courses: 28, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 pt-24 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in slide-in-from-left duration-700">
              <div className="inline-block">
                <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  ✨ India's Favourite Learning App for Students
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Make Learning
                <span className="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Fun & Easy!
                </span>
              </h1>
              
              <p className="text-xl text-gray-700 leading-relaxed">
                NCERT-aligned courses for Classes 6-12 with interactive animations, practice tests, and expert teachers. Build strong foundations and score better!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses?category=K-12 Education">
                  <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-8 group">
                    Explore Courses
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 px-8">
                  Free Trial
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">185K+</div>
                  <div className="text-sm text-gray-600 mt-1">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">95%</div>
                  <div className="text-sm text-gray-600 mt-1">Improved Grades</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">4.8★</div>
                  <div className="text-sm text-gray-600 mt-1">Rating</div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-in slide-in-from-right duration-700">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxlYXJuaW5nfGVufDB8fHx8MTc2MDc5MzQyN3ww&ixlib=rb-4.1.0&q=85"
                alt="Students Learning"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 animate-in fade-in zoom-in duration-1000 delay-300">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-white fill-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Top Scores</div>
                    <div className="text-xs text-gray-500">In board exams</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grades Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Choose Your Class</h2>
            <p className="text-gray-600 text-lg">Comprehensive learning for all grades</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {grades.map((grade, index) => {
              const IconComponent = grade.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 hover:-translate-y-2">
                  <CardContent className="p-8 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="font-bold text-2xl mb-2">{grade.grade}</h3>
                    <p className="text-gray-600 mb-3">{grade.subjects}</p>
                    <div className="text-purple-600 font-semibold text-sm">{grade.students} students</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Popular Subjects</h2>
            <p className="text-gray-600 text-lg">Master every subject with expert guidance</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 hover:-translate-y-2 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-4">{subject.icon}</div>
                  <h3 className="font-bold text-lg mb-2">{subject.name}</h3>
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${subject.color}`}>
                    {subject.courses} courses
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Students Love Us?</h2>
            <p className="text-gray-600 text-lg">Learning made simple, engaging, and effective</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 hover:-translate-y-2">
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Popular K-12 Courses</h2>
              <p className="text-gray-600 text-lg">Start learning with our best courses</p>
            </div>
            <Link to="/courses?category=K-12 Education">
              <Button variant="outline" className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 mt-4 sm:mt-0">
                View All Courses
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {k12Courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Learning Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-3xl p-8 md:p-12 text-white">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-6">Learn With Advanced Features</h2>
                <div className="space-y-4 mb-8">
                  {[
                    'Interactive 3D animations and videos',
                    'Chapter-wise tests and assignments',
                    'Personalized learning path',
                    'Performance tracking dashboard',
                    'Practice questions with solutions'
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                      <span className="text-lg">{item}</span>
                    </div>
                  ))}
                </div>
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              <div className="hidden lg:block">
                <img
                  src="https://images.unsplash.com/photo-1610500796385-3ffc1ae2f046?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHw0fHxzdHVkZW50cyUyMGxlYXJuaW5nfGVufDB8fHx8MTc2MDc5MzQyN3ww&ixlib=rb-4.1.0&q=85"
                  alt="Learning Features"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Excel in Your Studies?</h2>
          <p className="text-xl mb-8 text-pink-100">Join millions of students learning with us</p>
          <Link to="/courses?category=K-12 Education">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8">
              Start Learning Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default K12;
