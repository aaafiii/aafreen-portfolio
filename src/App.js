import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">Aafreen Basheer</h1>
            <p className="text-indigo-600 font-medium mt-1">Software Engineer • Full-Stack Developer — Bengaluru, India</p>
            <p className="mt-4 text-gray-700 max-w-2xl">
              I design and deploy scalable web applications using React, Node.js, Docker, and AWS. 
              Solved 150+ DSA problems on LeetCode & Codeforces. Experienced in system engineering and cloud deployments.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="Aafreen_Software_Engineer_resume.docx" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Download Resume</a>
              <a href="https://github.com/aaafiii" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-md">GitHub</a>
              <a href="https://www.linkedin.com/in/aafreen-basheer-144730326/" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-md">LinkedIn</a>
              <a href="mailto:aafreenbasheer22@gmail.com" className="px-4 py-2 border rounded-md">Contact</a>
            </div>
          </div>
        </header>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <div className="mt-4 space-y-4">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold">E-Commerce Platform (MERN)</h3>
              <p className="text-sm text-gray-600 mt-1">
                Full-featured store with JWT auth, payments, Dockerized, deployed on AWS EC2.
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <strong>Impact:</strong> Automated CI/CD, handled 100+ simulated users.
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold">To-Do App (Dockerized)</h3>
              <p className="text-sm text-gray-600 mt-1">
                Microservice-ready to-do app deployed via AWS ECR/EC2.
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <strong>Impact:</strong> Automated build pipeline, demonstrated containerization best practices.
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold">Deepfake Detection (ML)</h3>
              <p className="text-sm text-gray-600 mt-1">
                Experimented with GAN discriminators for video authenticity detection using TensorFlow/PyTorch.
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <strong>Impact:</strong> Improved detection accuracy; reproducible ML pipeline.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Experience</h2>
          <div className="mt-4 space-y-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h3 className="font-semibold">Software Engineer Intern — Dell Technologies</h3>
              <ul className="mt-2 list-disc list-inside text-gray-600 text-sm">
                <li>Automated diagnostic tools with Python & Shell to reduce config time by 30%.</li>
                <li>Authored integration test scripts improving reliability.</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h3 className="font-semibold">Web Developer Trainee — TeachMaven</h3>
              <ul className="mt-2 list-disc list-inside text-gray-600 text-sm">
                <li>Built secure REST APIs with Node.js & MongoDB; implemented JWT auth.</li>
                <li>Introduced CI pipelines improving deployment efficiency by 20%.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-10 bg-indigo-50 p-6 rounded-xl">
          <h3 className="text-xl font-semibold">Skills</h3>
          <p className="text-gray-700 mt-2">
            JavaScript (ES6+), React, Node.js/Express, MongoDB, SQL, Docker, AWS (EC2/ECR), 
            Python, JUnit, Selenium, PyTest, CI/CD pipelines.
          </p>
        </section>

        <section className="mt-10 bg-indigo-50 p-6 rounded-xl">
          <h3 className="text-xl font-semibold">Actively looking for Software Engineer / Full-Stack roles</h3>
          <p className="text-gray-700 mt-2">
            If you want a developer who ships reliable services and learns fast — let’s talk.
          </p>
          <a href="mailto:aafreenbasheer22@gmail.com" className="mt-3 inline-block px-4 py-2 bg-indigo-600 text-white rounded-md">Email me</a>
        </section>
      </div>

      <footer className="py-8 text-center text-sm text-gray-500">
        © 2025 Aafreen Basheer — Built with React & Tailwind CSS
      </footer>
    </div>
  );
}
