import React from 'react';
import { Link } from 'react-router-dom';
import { Award, TrendingUp, Target, BookOpen, ArrowRight, CheckCircle, Users, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import CourseCard from '../components/CourseCard';
import { courses, testimonials } from '../mockData';

const TestPrep = () => {
  const testPrepCourses = courses.filter(c => c.category === 'Test Preparation');
  const testPrepTestimonials = testimonials.filter(t => t.role.includes('JEE') || t.role.includes('NEET'));

  const examTypes = [
    { name: 'JEE Advanced', students: '50,000+', successRate: '95%', icon: Award },
    { name: 'NEET', students: '45,000+', successRate: '93%', icon: Target },
    { name: 'CAT', students: '30,000+', successRate: '90%', icon: TrendingUp },
    { name: 'UPSC', students: '25,000+', successRate: '88%', icon: BookOpen }
  ];

  const features = [
    {
      title: 'Expert Faculty',
      description: 'Learn from IIT/AIIMS alumni and top educators',
      icon: Award
    },
    {
      title: 'Comprehensive Coverage',
      description: 'Complete syllabus with topic-wise modules',
      icon: BookOpen
    },
    {
      title: 'Mock Tests',
      description: 'Regular practice tests with detailed analysis',
      icon: Target
    },
    {
      title: 'Live Doubt Sessions',
      description: 'Interactive classes with instant doubt clearing',
      icon: Users
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white pt-24 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in slide-in-from-left duration-700">
              <div className="inline-block">
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold">
                  🎯 Top-Ranked Test Preparation Platform
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Crack Your
                <span className="block text-yellow-300">
                  Dream Exam
                </span>
              </h1>
              
              <p className="text-xl text-blue-100 leading-relaxed">
                Comprehensive preparation for JEE, NEET, CAT, UPSC and more. Join thousands of successful students who achieved their goals with us.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses?category=Test Preparation">
                  <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 group">
                    Browse Courses
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8">
                  Free Trial Class
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">95%</div>
                  <div className="text-sm text-blue-100 mt-1">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">150K+</div>
                  <div className="text-sm text-blue-100 mt-1">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">500+</div>
                  <div className="text-sm text-blue-100 mt-1">Top Rankers</div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-in slide-in-from-right duration-700">
              <img
                src="https://images.unsplash.com/photo-1565598621680-94ac0c22b148?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHxzdHVkZW50cyUyMGxlYXJuaW5nfGVufDB8fHx8MTc2MDc5MzQyN3ww&ixlib=rb-4.1.0&q=85"
                alt="Test Preparation"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 animate-in fade-in zoom-in duration-1000 delay-300">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">AIR 1 Achievers</div>
                    <div className="text-xs text-gray-500">In multiple exams</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Exams We Cover</h2>
            <p className="text-gray-600 text-lg">Specialized preparation for all major competitive exams</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {examTypes.map((exam, index) => {
              const IconComponent = exam.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 hover:-translate-y-2">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-xl mb-2">{exam.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{exam.students} students</p>
                    <div className="text-green-600 font-semibold">{exam.successRate} success</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose Our Test Prep?</h2>
            <p className="text-gray-600 text-lg">Everything you need to crack competitive exams</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 hover:-translate-y-2">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-8 h-8" />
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
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Popular Test Prep Courses</h2>
              <p className="text-gray-600 text-lg">Choose the right course for your exam</p>
            </div>
            <Link to="/courses?category=Test Preparation">
              <Button variant="outline" className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 mt-4 sm:mt-0">
                View All Courses
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testPrepCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-gray-600 text-lg">Hear from our top rankers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testPrepTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-0 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="font-bold text-lg">{testimonial.name}</div>
                          <div className="text-sm text-purple-600 font-semibold">{testimonial.role}</div>
                        </div>
                        <Award className="w-8 h-8 text-yellow-500" />
                      </div>
                      <p className="text-gray-700 leading-relaxed">{testimonial.content}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Study Plan */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Get Your Personalized Study Plan</h2>
                <p className="text-blue-100 text-lg mb-6">
                  Take a free assessment test and get a customized preparation strategy designed just for you.
                </p>
                <div className="space-y-3 mb-6">
                  {['Identify your strengths and weaknesses', 'Get topic-wise study recommendations', 'Track your progress with analytics'].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-300 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                  Start Free Assessment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              <div className="hidden lg:block">
                <img
                  src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwzfHxzdHVkZW50cyUyMGxlYXJuaW5nfGVufDB8fHx8MTc2MDc5MzQyN3ww&ixlib=rb-4.1.0&q=85"
                  alt="Study Plan"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Preparation?</h2>
          <p className="text-xl mb-8 text-purple-100">Join thousands of successful students today</p>
          <Link to="/courses?category=Test Preparation">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8">
              Explore Test Prep Courses
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default TestPrep;
