import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Ngô Mỹ Hà Giang",
    role: "Học viên TDK14, MWK1",
    content: "Sau 18 tháng học tập nghiêm túc, mình đã chuyển đổi sang công việc cho phép bản thân chủ động hơn về thời gian. MindEnglish không chỉ giúp mình nâng cao tiếng Anh mà còn thay đổi tư duy tích cực.",
    rating: 5
  },
  {
    name: "Pham Hoai Lynh",
    role: "Học viên Membership",
    content: "Ở tuổi 44, mình tham gia membership để tiếp tục nâng cấp bản thân mỗi ngày. Việc học hỏi không chỉ để phát triển bản thân, mà còn là cách để mình luôn thấu hiểu và vững vàng đồng hành cùng các con.",
    rating: 5
  },
  {
    name: "Đặng Thùy Linh",
    role: "Học viên TDK42",
    content: "Mình là mẹ của hai con 11 tuổi và 3 tuổi. Mục tiêu của mình là thi IELTS 7.0 và tìm kiếm cơ hội định cư. MindEnglish đã giúp mình có lộ trình rõ ràng để đồng hành cùng con hiệu quả.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Học viên nói gì về chúng tôi
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hàng ngàn học viên đã thay đổi cuộc sống nhờ MindEnglish
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                &quot;{testimonial.content}&quot;
              </p>
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
