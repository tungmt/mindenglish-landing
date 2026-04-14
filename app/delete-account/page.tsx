import type { Metadata } from "next";
import { FaExclamationTriangle, FaInfoCircle, FaEnvelope } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Xóa tài khoản - MindEnglish",
  description: "Hướng dẫn xóa tài khoản MindEnglish khỏi ứng dụng",
};

export default function DeleteAccount() {
  return (
    <main className="pt-24 pb-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Hướng dẫn xóa tài khoản</h1>
        
        <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
          {/* Warning */}
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <div className="flex items-start">
              <FaExclamationTriangle className="text-red-500 mt-1 mr-3 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-red-800 mb-2">Lưu ý quan trọng</h3>
                <p className="text-red-700">
                  Khi xóa tài khoản, tất cả dữ liệu học tập, tiến độ, và thông tin cá nhân của bạn 
                  sẽ bị xóa vĩnh viễn và không thể khôi phục.
                </p>
              </div>
            </div>
          </div>

          {/* What gets deleted */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Những gì sẽ bị xóa</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Tất cả thông tin cá nhân (tên, email, số điện thoại)</li>
              <li>Toàn bộ lịch sử học tập và tiến độ</li>
              <li>Kết quả bài tập và điểm số</li>
              <li>Các bình luận và hoạt động trong cộng đồng</li>
              <li>Danh sách khóa học đã đăng ký</li>
              <li>Thông tin thanh toán (nếu có)</li>
            </ul>
          </section>

          {/* How to delete - In App */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cách 1: Xóa tài khoản trong ứng dụng</h2>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-4">
              <div className="flex items-start">
                <FaInfoCircle className="text-blue-500 mt-1 mr-3 flex-shrink-0" />
                <p className="text-blue-700">
                  Đây là cách nhanh nhất và được khuyến nghị
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Đăng nhập vào ứng dụng MindEnglish</h3>
                  <p className="text-gray-700">Mở ứng dụng trên điện thoại của bạn và đăng nhập vào tài khoản cần xóa</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Vào phần Cài đặt</h3>
                  <p className="text-gray-700">Nhấn vào biểu tượng hồ sơ ở góc trên bên phải, sau đó chọn &quot;Cài đặt&quot;</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Chọn &quot;Quản lý tài khoản&quot;</h3>
                  <p className="text-gray-700">Cuộn xuống và tìm mục &quot;Quản lý tài khoản&quot;</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Nhấn &quot;Xóa tài khoản&quot;</h3>
                  <p className="text-gray-700">Chọn tùy chọn &quot;Xóa tài khoản vĩnh viễn&quot;</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                  5
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Xác nhận xóa</h3>
                  <p className="text-gray-700">Đọc cảnh báo, nhập mật khẩu của bạn, và xác nhận xóa tài khoản</p>
                </div>
              </div>
            </div>
          </section>

          {/* How to delete - Email Request */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cách 2: Gửi yêu cầu qua Email</h2>
            <p className="text-gray-700 mb-4">
              Nếu bạn không thể truy cập ứng dụng, bạn có thể gửi yêu cầu xóa tài khoản qua email:
            </p>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <FaEnvelope className="text-primary-600 mr-3" />
                <h3 className="font-semibold text-gray-900">Gửi email đến:</h3>
              </div>
              <p className="text-primary-600 font-semibold mb-4">support@mindenglish.vn</p>
              
              <div className="space-y-3">
                <p className="text-gray-700"><strong>Tiêu đề email:</strong> Yêu cầu xóa tài khoản MindEnglish</p>
                <div>
                  <p className="text-gray-700 mb-2"><strong>Nội dung cần bao gồm:</strong></p>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                    <li>Email đã đăng ký với MindEnglish</li>
                    <li>Số điện thoại (nếu có)</li>
                    <li>Xác nhận bạn muốn xóa tài khoản vĩnh viễn</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded">
              <p className="text-yellow-800">
                <strong>Thời gian xử lý:</strong> Yêu cầu xóa tài khoản qua email sẽ được xử lý trong vòng 5-7 ngày làm việc.
              </p>
            </div>
          </section>

          {/* What happens after */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Sau khi xóa tài khoản</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Bạn sẽ nhận được email xác nhận việc xóa tài khoản</li>
              <li>Tài khoản sẽ bị vô hiệu hóa ngay lập tức</li>
              <li>Dữ liệu sẽ được xóa hoàn toàn khỏi hệ thống trong vòng 30 ngày</li>
              <li>Bạn có thể đăng ký tài khoản mới bất kỳ lúc nào, nhưng không thể khôi phục dữ liệu cũ</li>
            </ul>
          </section>

          {/* Alternative options */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Các tùy chọn khác</h2>
            <p className="text-gray-700 mb-3">
              Nếu bạn không chắc chắn muốn xóa tài khoản vĩnh viễn, bạn có thể cân nhắc các tùy chọn sau:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Tạm ngừng tài khoản</h3>
                <p className="text-blue-800 text-sm">
                  Tạm thời vô hiệu hóa tài khoản của bạn mà không mất dữ liệu. Bạn có thể kích hoạt lại bất kỳ lúc nào.
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">Tắt thông báo</h3>
                <p className="text-green-800 text-sm">
                  Giữ tài khoản nhưng tắt tất cả thông báo email và push notification.
                </p>
              </div>
            </div>
          </section>

          {/* Help */}
          <section className="border-t pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cần trợ giúp?</h2>
            <p className="text-gray-700 mb-4">
              Nếu bạn gặp vấn đề trong quá trình xóa tài khoản hoặc có bất kỳ câu hỏi nào, 
              vui lòng liên hệ với chúng tôi:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700"><strong>Email hỗ trợ:</strong> support@mindenglish.vn</p>
              <p className="text-gray-700"><strong>Thời gian hỗ trợ:</strong> Thứ 2 - Thứ 6, 9:00 - 18:00 (GMT+7)</p>
            </div>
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
