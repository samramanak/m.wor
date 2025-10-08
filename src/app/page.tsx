"use client";
import React from "react";
import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-700 via-pink-600 to-blue-600 text-white font-sans">
      <header className="text-center py-8">
        <h1 className="text-5xl font-extrabold animate-pulse">
          ✨ Star World ✨
        </h1>
        <p className="text-lg mt-2">By Samra Manak</p>
      </header>

      {/* Home Section */}
      <section className="text-center py-10 px-4">
        <h2 className="text-3xl font-semibold mb-4">Welcome to Star World</h2>
        <p className="max-w-2xl mx-auto mb-6">
          Step into the magic of galaxies and stars — where dreams meet the
          universe! Explore shining lights, colorful skies, and the beauty of
          the cosmos.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Image
            src="/star1.jpg"
            alt="Galaxy View"
            width={350}
            height={250}
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform"
          />
          <Image
            src="/star2.jpg"
            alt="Star Cluster"
            width={350}
            height={250}
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white/10 py-10 px-6 rounded-2xl mx-4 mt-10 text-center">
        <h2 className="text-3xl font-semibold mb-4">About Star World</h2>
        <p className="max-w-2xl mx-auto text-lg">
          Star World is a place where imagination meets space. Created by{" "}
          <span className="font-bold text-yellow-300">Samra Manak</span>, it’s a
          journey through glowing constellations, planets, and shining dreams.
          Discover, learn, and feel inspired by the endless sky.
        </p>
        <div className="mt-6 flex justify-center">
          <Image
            src="/gay.jpg"
            alt="Galaxy Art"
            width={400}
            height={250}
            className="rounded-2xl shadow-xl"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-10 text-center">
        <h2 className="text-3xl font-semibold mb-4">Contact Me</h2>
        <p className="text-lg mb-2">
          If you love stars as much as I do, let’s connect!
        </p>
        <p className="text-xl font-bold text-yellow-300">
          ✉️  | Samra Manak
        </p>
        <div className="flex justify-center mt-6">
          <Image
            src="/cont.jpg"
            alt="Star Contact"
            width={350}
            height={230}
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>

      <footer className="text-center py-6 mt-10 bg-white/10 rounded-t-2xl">
        <p className="text-sm">© 2025 Star World by Samra Manak</p>
      </footer>
    </div>
  );
}
