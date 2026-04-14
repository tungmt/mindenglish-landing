import Link from "next/link";
import { FaFacebook, FaYoutube, FaInstagram, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold text-primary-400">Mind</span>
              <span className="text-2xl font-bold">English</span>
            </div>
            <p className="text-gray-400 mb-4">
              Nền tảng học tiếng Anh online hàng đầu Việt Nam. 
              Phương pháp học hiệu quả, cộng đồng năng động.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                <FaFacebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                <FaYoutube size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                <FaInstagram size={24} />
              </a>
              <a href="mailto:contact@mindenglish.vn" className="text-gray-400 hover:text-primary-400 transition">
                <FaEnvelope size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Liên kết</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/#features" className="text-gray-400 hover:text-primary-400 transition">
                  Tính năng
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-gray-400 hover:text-primary-400 transition">
                  Về chúng tôi
                </Link>
              </li>
              <li>
                <a href="https://app.mindenglish.vn" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-400 transition">
                  Cộng đồng
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Pháp lý</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy-policy" className="text-gray-400 hover:text-primary-400 transition">
                  Chính sách bảo mật
                </Link>
              </li>
              <li>
                <Link href="/delete-account" className="text-gray-400 hover:text-primary-400 transition">
                  Xóa tài khoản
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy#terms" className="text-gray-400 hover:text-primary-400 transition">
                  Điều khoản sử dụng
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} MindEnglish. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
