export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Về MindEnglish
            </h2>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                MindEnglish là nền tảng học tiếng Anh online hàng đầu tại Việt Nam, 
                được xây dựng với sứ mệnh giúp mọi người tự tin giao tiếp tiếng Anh 
                và phát triển bản thân.
              </p>
              <p>
                Chúng tôi tin rằng học tiếng Anh không chỉ là việc học ngôn ngữ, 
                mà còn là hành trình phát triển tư duy, mở rộng tầm nhìn và kết nối 
                với thế giới.
              </p>
              <p>
                Với phương pháp học tập khoa học, nội dung chất lượng cao và cộng đồng 
                năng động, chúng tôi đã đồng hành cùng hàng ngàn học viên trên hành trình 
                chinh phục tiếng Anh.
              </p>
            </div>
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Triết lý &quot;Mẹ Giàu - Con Giỏi&quot;
              </h3>
              <p className="text-gray-700 text-lg">
                Chúng tôi đặc biệt chú trọng vào việc hỗ trợ các bậc phụ huynh phát triển 
                bản thân, vì khi người mẹ không ngừng học hỏi và tiến bộ, đó chính là 
                tấm gương tốt nhất cho sự trưởng thành của con cái.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl font-bold text-primary-600 mb-2">5+</div>
              <div className="text-gray-600">Năm kinh nghiệm</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
              <div className="text-gray-600">Giảng viên</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl font-bold text-primary-600 mb-2">100+</div>
              <div className="text-gray-600">Khóa học</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl font-bold text-primary-600 mb-2">24/7</div>
              <div className="text-gray-600">Hỗ trợ học viên</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
