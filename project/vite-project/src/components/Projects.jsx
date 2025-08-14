import React from 'react';

const projectList = [
  {
    title: 'web-sprint-challenge-advanced-web-applications',
    description: 'Implemented an advanced web app that updates and stores articles for users. • Used an authentication login to regulate users and protect their data',
    github: 'https://github.com/Addowa/web-sprint-challenge-advanced-web-applications',
    demo: 'No demo'
  },
  {
    title: 'W_S10_Challenge_Advanced_state_management',
    description: 'Built a pizza app that takes in pizza orders from customers and displays them. • Managed the state of the components using store redux for a dynamic user experience',
    github: 'https://github.com/Addowa/W_S10_Challenge-Advanced-state-management',
    demo: 'No demo'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="p-8">
      <h2 className="text-3xl font-semibold mb-4">My Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projectList.map((project, index) => (
          <div key={index} className="border p-4 rounded shadow">
            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
            <p className="mb-2">{project.description}</p>
            <a href={project.github} className="text-blue-500 hover:underline mr-4">GitHub</a>
            {project.demo !== 'No demo' && (
              <a href={project.demo} className="text-blue-500 hover:underline">Live Demo</a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
