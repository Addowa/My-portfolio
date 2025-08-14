import React from 'react';

export default function Navbar() {
  return (
    <nav className="p-4 shadow-md sticky top-0 bg-white dark:bg-gray-800 z-50">
      <ul className="flex justify-around">
        <li><a href="#hero" className="hover:text-blue-500">Home</a></li>
        <li><a href="#skills" className="hover:text-blue-500">Skills</a></li>
        <li><a href="#projects" className="hover:text-blue-500">Projects</a></li>
        <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
      </ul>
    </nav>
  );
}