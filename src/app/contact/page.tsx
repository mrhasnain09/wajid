"use client";

import React from "react";

const ContactPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 text-white overflow-hidden">

      {/* Navbar */}
      <header className="flex justify-center space-x-10 py-6 bg-black/40 backdrop-blur-md shadow-md sticky top-0 z-10">
        <a href="/" className="hover:text-yellow-400 transition font-semibold">Home</a>
        <a href="/about" className="hover:text-yellow-400 transition font-semibold">About</a>
        <a href="/contact" className="hover:text-yellow-400 transition font-semibold">Contact</a>
      </header>

      {/* Contact Section */}
      <main className="flex flex-col justify-center items-center text-center min-h-screen px-6 py-12 space-y-12">
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 animate-pulse drop-shadow-lg">
          Get in Touch 💬
        </h1>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-4xl">
          <div className="bg-white/20 p-8 rounded-2xl shadow-lg hover:bg-white/30 transition">
            <h2 className="text-2xl font-bold text-yellow-400 mb-2">Email</h2>
            <p className="text-gray-200">contact@ai-automation.com</p>
          </div>
          <div className="bg-white/20 p-8 rounded-2xl shadow-lg hover:bg-white/30 transition">
            <h2 className="text-2xl font-bold text-yellow-400 mb-2">Phone</h2>
            <p className="text-gray-200">+92 300 1234567</p>
          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-white/20 p-8 rounded-2xl shadow-lg w-full max-w-lg flex flex-col space-y-4 backdrop-blur-sm">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded-lg bg-white/10 text-gray-900 outline-none placeholder-gray-200"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-white/10 text-gray-900 outline-none placeholder-gray-200"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-white/10 text-gray-900 outline-none resize-none h-32 placeholder-gray-200"
          />
          <button
            type="submit"
            className="w-full py-3 bg-yellow-400 text-purple-900 font-semibold rounded-xl shadow-lg hover:bg-yellow-500 hover:text-white transition transform hover:-translate-y-1"
          >
            Send Message
          </button>
        </form>
      </main>

      {/* Night Stars Background */}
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

export default ContactPage;
