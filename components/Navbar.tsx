"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-primary-600">Mind</span>
              <span className="text-2xl font-bold text-gray-800">English</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/#features" className="text-gray-700 hover:text-primary-600 transition">
              Tính năng
            </Link>
            <Link href="/#about" className="text-gray-700 hover:text-primary-600 transition">
              Về chúng tôi
            </Link>
            <Link href="/#testimonials" className="text-gray-700 hover:text-primary-600 transition">
              Đánh giá
            </Link>
            <Link href="/privacy-policy" className="text-gray-700 hover:text-primary-600 transition">
              Chính sách
            </Link>
            <a
              href="https://app.mindenglish.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-600 text-white px-6 py-2 rounded-full hover:bg-primary-700 transition"
            >
              Đăng nhập
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-600 focus:outline-none"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <Link
              href="/#features"
              className="block px-3 py-2 text-gray-700 hover:text-primary-600 transition"
              onClick={() => setIsOpen(false)}
            >
              Tính năng
            </Link>
            <Link
              href="/#about"
              className="block px-3 py-2 text-gray-700 hover:text-primary-600 transition"
              onClick={() => setIsOpen(false)}
            >
              Về chúng tôi
            </Link>
            <Link
              href="/#testimonials"
              className="block px-3 py-2 text-gray-700 hover:text-primary-600 transition"
              onClick={() => setIsOpen(false)}
            >
              Đánh giá
            </Link>
            <Link
              href="/privacy-policy"
              className="block px-3 py-2 text-gray-700 hover:text-primary-600 transition"
              onClick={() => setIsOpen(false)}
            >
              Chính sách
            </Link>
            <a
              href="https://app.mindenglish.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition text-center mx-3"
            >
              Đăng nhập
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
