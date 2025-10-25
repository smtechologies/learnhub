import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Dashboard from './pages/Dashboard';
import LessonPlayer from './pages/LessonPlayer';
import Quiz from './pages/Quiz';
import TestPrep from './pages/TestPrep';
import K12 from './pages/K12';
import Programming from './pages/Programming';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/lesson/:courseId" element={<LessonPlayer />} />
          <Route path="/quiz/:courseId" element={<Quiz />} />
          <Route path="/test-prep" element={<TestPrep />} />
          <Route path="/k-12" element={<K12 />} />
          <Route path="/programming" element={<Programming />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
