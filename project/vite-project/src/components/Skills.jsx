import React from 'react';

export default function Skills() {
  return (
    <section id="skills" className="p-8">
      <h2 className="text-3xl font-semibold mb-4">Skills & Technologies</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold mb-2">Front End</h3>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <li>JavaScript</li>
            <li>HTML</li>
            <li>CSS</li>
            <li>VS Code</li>
            <li>React.js</li>
            <li>Jest</li>
            <li>Yup</li>
            <li>Axios</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2">Backend</h3>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <li>GitHub</li>
            <li>Express</li>
            <li>Node.js</li>
            <li>SQL</li>
            <li>Heroku</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2">Additional</h3>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <li>Vercel</li>
            <li>SQLite3</li>
            <li>Knex</li>
          </ul>
        </div>
      </div>
    </section>
  );
}