import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Laptop, Rocket, Zap, ArrowRight, CheckCircle, Terminal, Database, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import CourseCard from '../components/CourseCard';
import { courses } from '../mockData';

const Programming = () => {
  const programmingCourses = courses.filter(c => c.category === 'Programming');

  const technologies = [
    { name: 'Python', icon: '🐍', level: 'Beginner to Advanced', students: '32K+' },
    { name: 'JavaScript', icon: '⚡', level: 'Web Development', students: '28K+' },
    { name: 'Data Science', icon: '📊', level: 'Advanced', students: '19K+' },
    { name: 'Java', icon: '☕', level: 'Enterprise', students: '25K+' },
    { name: 'React', icon: '⚛️', level: 'Frontend', students: '22K+' },
    { name: 'Node.js', icon: '🟢', level: 'Backend', students: '18K+' },
  ];

  const features = [
    {
      title: 'Hands-on Projects',
      description: 'Build real-world applications while learning',
      icon: Laptop,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Industry Experts',
      description: 'Learn from developers at top tech companies',
      icon: Code,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Latest Technologies',
      description: 'Stay updated with current industry standards',
      icon: Zap,
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Career Support',
      description: 'Resume building and interview preparation',
      icon: Rocket,
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const learningPaths = [
    {
      title: 'Frontend Development',
      description: 'HTML, CSS, JavaScript, React, Vue.js',
      icon: Globe,
      courses: 15,
      duration: '6 months'
    },
    {
      title: 'Backend Development',
      description: 'Node.js, Python, databases, APIs',
      icon: Database,
      courses: 12,
      duration: '5 months'
    },
    {
      title: 'Full Stack Development',
      description: 'Complete web development stack',
      icon: Terminal,
      courses: 20,
      duration: '10 months'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2djEwaC0yVjE2aDJ6bTAgMjB2MTBoLTJWMzZoMnptLTIwIDBoMTB2Mmg4djJoLTEwdi0ySDh2LTJ6bTAtMjBoMTB2MmgtOHYySDh2LTJ6bTAgMjBoMTB2Mmg4djJoLTEwdi0ySDh2LTJ6bTAtMjBoMTB2MmgtOHYySDh2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in slide-in-from-left duration-700">
              <div className="inline-block">
                <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  💻 Master In-Demand Tech Skills
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Code Your
                <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Future
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Learn programming from scratch or advance your skills. Build real projects, work with modern technologies, and prepare for a successful tech career.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses?category=Programming">
                  <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 group">
                    Explore Courses
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 px-8">
                  Free Coding Workshop
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">100K+</div>
                  <div className="text-sm text-gray-400 mt-1">Developers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">500+</div>
                  <div className="text-sm text-gray-400 mt-1">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">85%</div>
                  <div className="text-sm text-gray-400 mt-1">Hired</div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-in slide-in-from-right duration-700">
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl shadow-2xl p-8 border border-cyan-500/20">
                <div className="bg-slate-950 rounded-lg p-6 font-mono text-sm">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-cyan-400">const <span className="text-white">learnToCode</span> = () =&gt; {'{'}</div>
                    <div className="pl-4 text-purple-400">console.log(<span className="text-green-400">'Hello World!'</span>);</div>
                    <div className="pl-4 text-purple-400">buildProjects();</div>
                    <div className="pl-4 text-purple-400">getLandJob();</div>
                    <div className="text-cyan-400">{'}'}</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl shadow-xl p-6 animate-in fade-in zoom-in duration-1000 delay-300">
                <div className="flex items-center space-x-3">
                  <Rocket className="w-6 h-6 text-white" />
                  <div>
                    <div className="font-bold text-white">Career Ready</div>
                    <div className="text-xs text-cyan-100">In 6 months</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Popular Technologies</h2>
            <p className="text-gray-600 text-lg">Learn the most in-demand programming languages and frameworks</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {technologies.map((tech, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 hover:-translate-y-2 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-3">{tech.icon}</div>
                  <h3 className="font-bold mb-1">{tech.name}</h3>
                  <p className="text-xs text-gray-600 mb-2">{tech.level}</p>
                  <div className="text-xs text-purple-600 font-semibold">{tech.students}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Choose Your Path</h2>
            <p className="text-gray-600 text-lg">Structured learning paths for your career goals</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {learningPaths.map((path, index) => {
              const IconComponent = path.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 hover:-translate-y-2">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-xl mb-2">{path.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{path.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-purple-600 font-semibold">{path.courses} courses</span>
                      <span className="text-gray-500">{path.duration}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Learn Programming With Us?</h2>
            <p className="text-gray-600 text-lg">The most effective way to become a professional developer</p>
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
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Popular Programming Courses</h2>
              <p className="text-gray-600 text-lg">Start your coding journey today</p>
            </div>
            <Link to="/courses?category=Programming">
              <Button variant="outline" className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 mt-4 sm:mt-0">
                View All Courses
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programmingCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-3xl p-8 md:p-12 text-white">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-6">Build Your Portfolio</h2>
                <p className="text-gray-300 text-lg mb-8">
                  Create impressive projects that showcase your skills to potential employers. From web apps to machine learning models.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    'E-commerce platforms',
                    'Social media applications',
                    'Data visualization dashboards',
                    'Machine learning projects',
                    'Mobile applications'
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                      <span className="text-lg">{item}</span>
                    </div>
                  ))}
                </div>
                <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white">
                  View Sample Projects
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              <div className="hidden lg:block">
                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjB0ZWNobm9sb2d5fGVufDB8fHx8MTc2MDc5MzQzMXww&ixlib=rb-4.1.0&q=85"
                  alt="Programming"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Your Coding Journey Today</h2>
          <p className="text-xl mb-8 text-cyan-100">Join thousands of developers building amazing things</p>
          <Link to="/courses?category=Programming">
            <Button size="lg" className="bg-white text-cyan-600 hover:bg-gray-100 px-8">
              Explore Programming Courses
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Programming;
