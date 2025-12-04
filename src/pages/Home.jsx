import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">

      {/* 🔹 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src="/videos/background.mp4" type="video/mp4" />
      </video>

      {/* 🔹 Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* 🔹 Content */}
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-6xl font-bold mb-4 text-white text-center">
          Welcome to Codetemp
        </h1>
        <p className="text-gray-200 mb-6">
          Learn, Visualise and Practise Data Structure and Algorithms
        </p>

        <div className="space-x-4">
          <Link className="bg-blue-600 text-white px-4 py-2 rounded" to="/visualiser">
            Start visualising..
          </Link>
          <Link className="bg-gray-800 text-white px-4 py-2 rounded" to="/login">
            Login
          </Link>
        </div>
      </div>

    </div>
  );
};

export default Home;
