import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Clock, BookOpen } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

const CourseCard = ({ course, showProgress = false }) => {
  return (
    <Link to={`/course/${course.id}`}>
      <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white h-full">
        <div className="relative overflow-hidden">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-3 right-3">
            <Badge className="bg-white text-purple-600 hover:bg-white">
              {course.category}
            </Badge>
          </div>
          {showProgress && course.progress > 0 && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
              <div className="text-white text-xs mb-1">{course.progress}% Complete</div>
              <Progress value={course.progress} className="h-1.5" />
            </div>
          )}
        </div>
        
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded">
              {course.level}
            </span>
            <div className="flex items-center space-x-1 text-amber-500">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-semibold text-gray-700">{course.rating}</span>
            </div>
          </div>
          
          <h3 className="font-bold text-lg mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
            {course.title}
          </h3>
          
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {course.description}
          </p>
          
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{course.students.toLocaleString()} students</span>
            </div>
            <div className="flex items-center space-x-1">
              <BookOpen className="w-4 h-4" />
              <span>{course.lessons} lessons</span>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <div className="flex items-center space-x-1 text-gray-500 text-sm">
            <Clock className="w-4 h-4" />
            <span>{course.duration}</span>
          </div>
          <div className="text-xl font-bold text-purple-600">
            ₹{course.price.toLocaleString()}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default CourseCard;
