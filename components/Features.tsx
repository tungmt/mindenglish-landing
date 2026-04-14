import { FaBook, FaUsers, FaMobile, FaTrophy } from "react-icons/fa";

const features = [
  {
    icon: FaBook,
    title: "Nội dung phong phú",
    description: "Hàng trăm khóa học từ cơ bản đến nâng cao, IELTS, giao tiếp, và nhiều chủ đề khác."
  },
  {
    icon: FaUsers,
    title: "Cộng đồng năng động",
    description: "Kết nối với hàng ngàn học viên, chia sẻ kinh nghiệm, động viên lẫn nhau tiến bộ."
  },
  {
    icon: FaMobile,
    title: "Học mọi lúc mọi nơi",
    description: "Ứng dụng mobile tiện lợi, học tiếng Anh bất cứ khi nào bạn muốn."
  },
  {
    icon: FaTrophy,
    title: "Phương pháp hiệu quả",
    description: "Phương pháp học tập khoa học, tập trung vào kỹ năng thực hành và tư duy tích cực."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tại sao chọn MindEnglish?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Chúng tôi cung cấp trải nghiệm học tập toàn diện với công nghệ hiện đại
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="text-2xl text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
