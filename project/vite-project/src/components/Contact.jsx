import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="p-8">
      <h2 className="text-3xl font-semibold mb-4">Contact Me</h2>
      <p>Feel free to reach out via email or connect on LinkedIn.</p>
      <ul className="mt-4">
        <li>Email: <a href="mailto:adowabdi007@icloud.com" className="text-blue-500">adowabdi007@icloud.com</a></li>
        <li>LinkedIn: <a href="https://www.linkedin.com/in/adow-abdi-628211317/" className="text-blue-500">Adow Abdi</a></li>
        <li>GitHub: <a href="https://github.com/Addowa" className="text-blue-500">Addowa</a></li>
      </ul>
    </section>
  );
}