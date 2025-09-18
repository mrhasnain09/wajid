"use client";

import React from "react";

const AboutPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 text-white overflow-hidden">

      {/* Navbar */}
      <header className="flex justify-center space-x-10 py-6 bg-black/40 backdrop-blur-md shadow-md sticky top-0 z-10">
        <a href="/" className="hover:text-yellow-400 transition font-semibold">Home</a>
        <a href="/about" className="hover:text-yellow-400 transition font-semibold">About</a>
        <a href="/contact" className="hover:text-yellow-400 transition font-semibold">Contact</a>
      </header>

      {/* About Content */}
      <main className="flex flex-col justify-center items-center text-center min-h-screen px-6 py-12 space-y-10">
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 animate-pulse drop-shadow-lg">
          About Me 🤖
        </h1>

        <p className="text-gray-200 max-w-3xl text-lg md:text-xl leading-relaxed">
          I'm an AI Automation Developer dedicated to creating intelligent solutions that streamline processes and enhance productivity.  
          With expertise in AI technologies, I transform ideas into automated workflows that save time and drive efficiency.
        </p>

        <p className="text-gray-200 max-w-3xl text-lg md:text-xl leading-relaxed">
          My approach combines innovation with practical implementation, ensuring that each solution is tailored to the unique needs of my clients.  
          I aim to deliver seamless experiences that make complex tasks simple and actionable.
        </p>

        <p className="text-gray-200 max-w-3xl text-lg md:text-xl leading-relaxed">
          Whether you're looking to automate repetitive tasks, build smart AI tools, or optimize your business processes, I provide professional and reliable solutions that empower your workflow.
        </p>

        {/* Call-to-Action */}
        <a
          href="/contact"
          className="px-8 py-4 bg-yellow-400 text-purple-900 font-semibold rounded-xl shadow-lg hover:bg-yellow-500 hover:text-white transition transform hover:-translate-y-1"
        >
          Contact Me
        </a>
      </main>

      {/* Night Stars Animation */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-70 animate-twinkle"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default AboutPage;
