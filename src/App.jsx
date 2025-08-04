import profilePhoto from "./assets/seema profile.jpg";

import React from "react";

const Header = () => (
  <header className="bg-blue-600 text-white p-5 text-center shadow-md">
    <h1 className="text-3xl font-bold">My Profile</h1>
  </header>
);

const About = () => (
  <section className="text-center mt-10">
    <img
    src={profilePhoto}
    alt="Profile"
    className="custom-profile-img  w-20 h-20 md:w-24 md:h-24 rounded-full mx-auto shadow-lg object-cover"
  />
    <h2 className="text-2xl font-semibold mt-4">Seema</h2>
    <p className="text-gray-600 mt-2 max-w-md mx-auto">
      I'm a passionate Frontend Developer learning React, JavaScript, and Tailwind 
      I love building modern and responsive UI.
    </p>
  </section>

);

const Skills = () => (
  <section className="mt-10 text-center">
    <h3 className="text-xl font-semibold mb-4">Skills</h3>
    <div className="flex justify-center gap-4 flex-wrap skills">
      {["React", "JavaScript", "Tailwind CSS", "HTML", "CSS"].map((skill) => (
        <span
          key={skill}
          className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full shadow-sm hover:bg-blue-600 hover:text-white transition"
        >
          {skill}
        </span>
      ))}
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-800 text-white text-center py-4 mt-10">
    <p>Connect with me:</p>
    <div className="flex justify-center gap-4 mt-2">
      <a href="https://github.com" target="_blank" className="hover:text-blue-400">
        GitHub
      </a>
      <a href="https://linkedin.com" target="_blank" className="hover:text-blue-400">
        LinkedIn
      </a>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      <Header />
      <About />
      <Skills />
      <Footer />
    </div>
  );
};

export default App;


