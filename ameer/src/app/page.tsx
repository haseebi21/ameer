// src/app/page.tsx
"use client";
import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <h1 className="text-4xl font-bold text-blue-700 mb-4 text-center">
        Welcome to Our College
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl text-center mb-8">
        Our college is a hub of knowledge, innovation, and growth. We provide
        quality education, modern facilities, and opportunities that prepare
        students for a successful future.
      </p>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-2">
            Academics
          </h2>
          <p className="text-gray-600">
            Our college offers diverse programs in science, arts, and commerce,
            ensuring excellence in every field of study.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-2">
            Campus Life
          </h2>
          <p className="text-gray-600">
            With cultural events, sports, and clubs, students enjoy a vibrant
            and engaging college experience.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-2">
            Facilities
          </h2>
          <p className="text-gray-600">
            Modern classrooms, libraries, and labs provide an excellent
            environment for learning and research.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 text-gray-500 text-sm">
        © 2025 Our College | All Rights Reserved
      </footer>
    </main>
  );
};

export default Home;
