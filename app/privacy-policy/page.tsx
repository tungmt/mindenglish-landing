import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chính sách bảo mật - MindEnglish",
  description: "Chính sách bảo mật và điều khoản sử dụng của MindEnglish",
};

export default function PrivacyPolicy() {
  return (
    <main className="pt-24 pb-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Chính sách bảo mật</h1>
        
        <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Giới thiệu</h2>
            <p className="text-gray-700 leading-relaxed">
              Chào mừng bạn đến với MindEnglish. Chúng tôi cam kết bảo vệ quyền riêng tư và 
              thông tin cá nhân của bạn. Chính sách bảo mật này giải thích cách chúng tôi thu thập, 
              sử dụng, và bảo vệ thông tin của bạn khi sử dụng dịch vụ của chúng tôi.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Thông tin chúng tôi thu thập</h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Chúng tôi thu thập các loại thông tin sau:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Thông tin cá nhân: tên, email, số điện thoại</li>
              <li>Thông tin học tập: tiến độ học, kết quả bài tập, điểm số</li>
              <li>Thông tin thiết bị: loại thiết bị, hệ điều hành, địa chỉ IP</li>
              <li>Cookies và dữ liệu sử dụng để cải thiện trải nghiệm người dùng</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Cách chúng tôi sử dụng thông tin</h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Thông tin của bạn được sử dụng cho các mục đích sau:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Cung cấp và cải thiện dịch vụ học tập</li>
              <li>Cá nhân hóa trải nghiệm học tập của bạn</li>
              <li>Gửi thông báo về tiến độ học và các cập nhật quan trọng</li>
              <li>Phân tích và cải thiện chất lượng nội dung</li>
              <li>Bảo vệ tài khoản và ngăn chặn gian lận</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Bảo mật thông tin</h2>
            <p className="text-gray-700 leading-relaxed">
              Chúng tôi áp dụng các biện pháp bảo mật kỹ thuật và tổ chức phù hợp để bảo vệ 
              thông tin cá nhân của bạn khỏi truy cập trái phép, mất mát, hoặc tiết lộ. Tất cả 
              dữ liệu được mã hóa và lưu trữ trên các máy chủ bảo mật.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Chia sẻ thông tin</h2>
            <p className="text-gray-700 leading-relaxed">
              Chúng tôi không bán hoặc chia sẻ thông tin cá nhân của bạn với bên thứ ba, 
              trừ khi được yêu cầu bởi pháp luật hoặc để cung cấp dịch vụ mà bạn yêu cầu 
              (ví dụ: xử lý thanh toán).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Quyền của người dùng</h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Bạn có các quyền sau đối với thông tin cá nhân của mình:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Truy cập và xem thông tin cá nhân của bạn</li>
              <li>Yêu cầu chỉnh sửa hoặc cập nhật thông tin</li>
              <li>Yêu cầu xóa tài khoản và dữ liệu (xem trang <a href="/delete-account" className="text-primary-600 hover:underline">Xóa tài khoản</a>)</li>
              <li>Rút lại sự đồng ý thu thập dữ liệu bất kỳ lúc nào</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Cookies</h2>
            <p className="text-gray-700 leading-relaxed">
              Chúng tôi sử dụng cookies để cải thiện trải nghiệm của bạn trên trang web. 
              Bạn có thể từ chối cookies thông qua cài đặt trình duyệt, nhưng điều này có thể 
              ảnh hưởng đến khả năng sử dụng một số tính năng của dịch vụ.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Thay đổi chính sách</h2>
            <p className="text-gray-700 leading-relaxed">
              Chúng tôi có thể cập nhật chính sách bảo mật này theo thời gian. Mọi thay đổi 
              quan trọng sẽ được thông báo qua email hoặc thông báo trên ứng dụng.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Liên hệ</h2>
            <p className="text-gray-700 leading-relaxed">
              Nếu bạn có bất kỳ câu hỏi nào về chính sách bảo mật này, vui lòng liên hệ:
            </p>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700"><strong>Email:</strong> privacy@mindenglish.vn</p>
              <p className="text-gray-700"><strong>Địa chỉ:</strong> Việt Nam</p>
            </div>
          </section>

          <section id="terms">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Điều khoản sử dụng</h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Khi sử dụng dịch vụ MindEnglish, bạn đồng ý với các điều khoản sau:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Sử dụng dịch vụ một cách hợp pháp và tuân thủ pháp luật hiện hành</li>
              <li>Không chia sẻ tài khoản của bạn với người khác</li>
              <li>Không sao chép, phân phối nội dung học tập mà không có sự cho phép</li>
              <li>Tôn trọng các thành viên khác trong cộng đồng</li>
              <li>Chịu trách nhiệm về bảo mật thông tin đăng nhập của bạn</li>
            </ul>
          </section>

          <div className="mt-8 pt-6 border-t">
            <p className="text-sm text-gray-500">
              Cập nhật lần cuối: {new Date().toLocaleDateString('vi-VN')}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
