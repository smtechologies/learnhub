import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Users, Clock, BookOpen, Award, CheckCircle, Play, Lock, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { courses, lessons, instructors } from '../mockData';

const CourseDetail = () => {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));
  const courseLessons = lessons.filter(l => l.courseId === parseInt(id));
  const instructor = instructors.find(i => i.name === course?.instructor);
  const [enrolled, setEnrolled] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Course not found</h2>
          <Link to="/courses">
            <Button>Browse Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleEnroll = () => {
    setEnrolled(true);
    // In real app, this would make an API call
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Badge className="mb-4 bg-white text-purple-600 hover:bg-white">
                {course.category}
              </Badge>
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg text-purple-100 mb-6">{course.description}</p>
              
              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 fill-current text-amber-400" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-purple-200">({course.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{course.lessons} lessons</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                {instructor && (
                  <>
                    <img
                      src={instructor.image}
                      alt={instructor.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white"
                    />
                    <div>
                      <div className="font-semibold">Created by {course.instructor}</div>
                      <div className="text-sm text-purple-200">{instructor.subject} Expert</div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-xl sticky top-24">
                <CardContent className="p-6">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 object-cover rounded-lg mb-6"
                  />
                  
                  <div className="text-3xl font-bold text-purple-600 mb-4">
                    ₹{course.price.toLocaleString()}
                  </div>
                  
                  {enrolled ? (
                    <Link to="/dashboard">
                      <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white mb-4">
                        Go to Dashboard
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      onClick={handleEnroll}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white mb-4"
                    >
                      Enroll Now
                    </Button>
                  )}
                  
                  <Button variant="outline" className="w-full border-2 border-purple-600 text-purple-600 hover:bg-purple-50">
                    Add to Wishlist
                  </Button>
                  
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Duration</span>
                      <span className="font-semibold">{course.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Level</span>
                      <span className="font-semibold">{course.level}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Lessons</span>
                      <span className="font-semibold">{course.lessons}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Certificate</span>
                      <Award className="w-4 h-4 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="instructor">Instructor</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">What you'll learn</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      {course.topics.map((topic, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">Course Description</h2>
                    <p className="text-gray-700 leading-relaxed">
                      {course.description} This comprehensive course covers all essential topics with detailed explanations,
                      practical examples, and hands-on exercises. You'll learn from industry experts and get lifetime access
                      to all course materials.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="curriculum">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">Course Curriculum</h2>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="section-1">
                        <AccordionTrigger>
                          <div className="flex items-center justify-between w-full pr-4">
                            <span className="font-semibold">Getting Started</span>
                            <span className="text-sm text-gray-500">{courseLessons.length} lessons</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-2">
                            {courseLessons.map((lesson) => (
                              <div
                                key={lesson.id}
                                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
                              >
                                <div className="flex items-center space-x-3">
                                  {lesson.completed ? (
                                    <CheckCircle className="w-5 h-5 text-green-500" />
                                  ) : enrolled ? (
                                    <Play className="w-5 h-5 text-purple-600" />
                                  ) : (
                                    <Lock className="w-5 h-5 text-gray-400" />
                                  )}
                                  <div>
                                    <div className="font-medium">{lesson.title}</div>
                                    <div className="text-sm text-gray-500">{lesson.type}</div>
                                  </div>
                                </div>
                                <span className="text-sm text-gray-500">{lesson.duration}</span>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="instructor">
                {instructor && (
                  <Card>
                    <CardContent className="p-6">
                      <h2 className="text-2xl font-bold mb-6">About the Instructor</h2>
                      <div className="flex items-start space-x-6">
                        <img
                          src={instructor.image}
                          alt={instructor.name}
                          className="w-24 h-24 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="text-xl font-bold mb-2">{instructor.name}</h3>
                          <p className="text-purple-600 font-semibold mb-4">{instructor.subject} Expert</p>
                          
                          <div className="grid grid-cols-3 gap-4 mb-4">
                            <div>
                              <div className="text-2xl font-bold text-purple-600">{instructor.experience}</div>
                              <div className="text-sm text-gray-600">Experience</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-purple-600">{instructor.students.toLocaleString()}</div>
                              <div className="text-sm text-gray-600">Students</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-purple-600">{instructor.rating}</div>
                              <div className="text-sm text-gray-600">Rating</div>
                            </div>
                          </div>
                          
                          <p className="text-gray-700 leading-relaxed">{instructor.bio}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Related Courses Sidebar */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-4">Related Courses</h3>
            <div className="space-y-4">
              {courses
                .filter(c => c.category === course.category && c.id !== course.id)
                .slice(0, 3)
                .map((relatedCourse) => (
                  <Link key={relatedCourse.id} to={`/course/${relatedCourse.id}`}>
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-4">
                        <img
                          src={relatedCourse.image}
                          alt={relatedCourse.title}
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                        <h4 className="font-semibold mb-2 line-clamp-2">{relatedCourse.title}</h4>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-amber-400 fill-current" />
                            <span className="text-sm font-semibold">{relatedCourse.rating}</span>
                          </div>
                          <span className="text-purple-600 font-bold">₹{relatedCourse.price.toLocaleString()}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
