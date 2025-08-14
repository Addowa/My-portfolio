import React from 'react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center p-8 text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">Hi, I'm Addow Abdi</h1>
      <p className="text-lg md:text-2xl mb-6">A passionate Full Stack Developer creating modern web applications.</p>
      <a href="#projects" className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition">View My Work</a>
    </section>
  );
}