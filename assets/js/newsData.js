// ===== MOCK DATA =====
const newsData = [
    {
        id: 1,
        title: "Xu hướng Pallet nhựa thân thiện môi trường 2025",
        category: "pallet",
        categoryName: "Pallet",
        excerpt:
            "Pallet nhựa tái chế đang trở thành xu hướng chính trong ngành logistics, giúp doanh nghiệp giảm chi phí và bảo vệ môi trường...",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
        date: "15/01/2025",
        author: "Nguyễn Văn A",
        readTime: "5 phút đọc",
        content: `
            <h2>Tại sao Pallet nhựa tái chế đang được ưa chuộng?</h2>
            <p>Trong bối cảnh toàn cầu hóa đang thúc đẩy các hoạt động logistics, pallet nhựa tái chế đang trở thành lựa chọn hàng đầu của nhiều doanh nghiệp. Không chỉ góp phần bảo vệ môi trường, loại pallet này còn mang lại nhiều lợi ích kinh tế và vận hành.</p>
            
            <h3>Ưu điểm vượt trội của Pallet nhựa tái chế</h3>
            <ul>
                <li><strong>Độ bền cao:</strong> Tuổi thọ lên đến 10 năm, gấp 3-4 lần pallet gỗ thông thường</li>
                <li><strong>Chống ẩm tốt:</strong> Không bị ảnh hưởng bởi độ ẩm, không mốc, mối mọt</li>
                <li><strong>Dễ vệ sinh:</strong> Bề mặt nhẵn, dễ dàng làm sạch và khử trùng</li>
                <li><strong>Thân thiện môi trường:</strong> 100% có thể tái chế, giảm lượng rác thải nhựa</li>
                <li><strong>An toàn:</strong> Không có đinh, gai, giảm nguy cơ thương tích cho người lao động</li>
            </ul>

            <h3>Tiết kiệm chi phí dài hạn</h3>
            <p>Mặc dù giá ban đầu cao hơn pallet gỗ khoảng 30-40%, nhưng với tuổi thọ gấp nhiều lần, pallet nhựa tái chế giúp doanh nghiệp tiết kiệm đáng kể chi phí trong dài hạn. Ngoài ra, việc bảo trì và thay thế ít hơn cũng giúp giảm thời gian ngừng hoạt động.</p>

            <blockquote>
                "Chúng tôi đã chuyển đổi hoàn toàn sang pallet nhựa tái chế và tiết kiệm được 25% chi phí vận hành sau 2 năm" - Giám đốc Logistics, Công ty ABC
            </blockquote>

            <h3>Xu hướng trong tương lai</h3>
            <p>Theo dự báo, thị trường pallet nhựa tái chế sẽ tăng trưởng 12% mỗi năm trong giai đoạn 2025-2030. Các quy định về môi trường ngày càng nghiêm ngặt cũng thúc đẩy doanh nghiệp chuyển đổi sang giải pháp xanh hơn.</p>
        `,
        tags: [
            "Pallet nhựa",
            "Tái chế",
            "Môi trường",
            "Logistics",
            "Tiết kiệm",
        ],
    },
    {
        id: 2,
        title: "Top 5 loại thùng nhựa công nghiệp được ưa chuộng nhất",
        category: "plastic",
        categoryName: "Thùng Nhựa",
        excerpt:
            "Khám phá những loại thùng nhựa công nghiệp phổ biến nhất trên thị trường, từ thùng đựng linh kiện đến thùng vận chuyển hàng hóa...",
        image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80",
        date: "12/01/2025",
        author: "Trần Thị B",
        readTime: "7 phút đọc",
        content: `
            <h2>Tổng quan về thùng nhựa công nghiệp</h2>
            <p>Thùng nhựa công nghiệp là công cụ không thể thiếu trong các nhà máy, xưởng sản xuất và kho bãi. Việc lựa chọn đúng loại thùng sẽ giúp tối ưu hóa quy trình làm việc và bảo quản hàng hóa tốt hơn.</p>

            <h3>1. Thùng nhựa có bánh xe</h3>
            <p>Đây là loại thùng được trang bị bánh xe di động, thuận tiện cho việc vận chuyển hàng hóa nặng trong kho. Thường có dung tích từ 100-300 lít, chịu tải trọng lên đến 200kg.</p>
            <ul>
                <li>Phù hợp với: Kho hàng, xưởng sản xuất, siêu thị</li>
                <li>Ưu điểm: Di chuyển dễ dàng, giảm sức lao động</li>
                <li>Giá tham khảo: 800.000 - 2.500.000 VNĐ</li>
            </ul>

            <h3>2. Thùng nhựa đặc (không bánh xe)</h3>
            <p>Loại thùng cơ bản nhất, thường dùng để chứa và sắp xếp hàng hóa cố định. Có nhiều kích thước từ nhỏ (10 lít) đến lớn (200 lít).</p>
            <ul>
                <li>Phù hợp với: Kho linh kiện, cửa hàng bán lẻ, gia đình</li>
                <li>Ưu điểm: Giá rẻ, đa dạng kích thước, dễ xếp chồng</li>
                <li>Giá tham khảo: 50.000 - 800.000 VNĐ</li>
            </ul>

            <h3>3. Thùng nhựa có nắp kín</h3>
            <p>Thiết kế với nắp đậy kín, bảo vệ hàng hóa khỏi bụi bẩn, ẩm mốc. Rất phù hợp với ngành thực phẩm, dược phẩm.</p>
            <ul>
                <li>Phù hợp với: Nhà máy thực phẩm, nhà thuốc, phòng thí nghiệm</li>
                <li>Ưu điểm: Vệ sinh, an toàn thực phẩm, chống ẩm</li>
                <li>Giá tham khảo: 150.000 - 1.200.000 VNĐ</li>
            </ul>

            <h3>4. Thùng nhựa rỗng (Sóng nhựa)</h3>
            <p>Làm từ nhựa PP, có cấu trúc rỗng ruột giúp giảm trọng lượng nhưng vẫn đảm bảo độ bền. Thường dùng để vận chuyển hàng hóa không quá nặng.</p>
            <ul>
                <li>Phù hợp với: Vận chuyển linh kiện điện tử, đóng gói hàng hóa</li>
                <li>Ưu điểm: Nhẹ, bền, chống nước, có thể in ấn</li>
                <li>Giá tham khảo: 200.000 - 1.500.000 VNĐ</li>
            </ul>

            <h3>5. Thùng nhựa có khay chia ngăn</h3>
            <p>Thiết kế với các khay chia nhỏ bên trong, giúp phân loại và sắp xếp linh kiện, phụ tùng nhỏ một cách khoa học.</p>
            <ul>
                <li>Phù hợp với: Xưởng cơ khí, điện tử, cửa hàng phụ tùng</li>
                <li>Ưu điểm: Quản lý dễ dàng, tránh thất thoát, tối ưu không gian</li>
                <li>Giá tham khảo: 300.000 - 2.000.000 VNĐ</li>
            </ul>

            <h3>Lời khuyên khi lựa chọn</h3>
            <p>Khi chọn thùng nhựa công nghiệp, cần xem xét: loại hàng hóa, tần suất sử dụng, môi trường làm việc và ngân sách. Nên ưu tiên các sản phẩm có chứng nhận chất lượng và từ nhà cung cấp uy tín.</p>
        `,
        tags: ["Thùng nhựa", "Công nghiệp", "Kho bãi", "Sản xuất", "Logistics"],
    },
    {
        id: 3,
        title: "Hướng dẫn lựa chọn vật tư đóng gói phù hợp",
        category: "packaging",
        categoryName: "Vật Tư",
        excerpt:
            "Từ băng keo, màng PE đến giấy bọc hàng, mỗi loại vật tư đóng gói có vai trò riêng trong việc bảo vệ và vận chuyển hàng hóa...",
        image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80",
        date: "10/01/2025",
        author: "Lê Văn C",
        readTime: "6 phút đọc",
        content: `
            <h2>Tầm quan trọng của vật tư đóng gói</h2>
            <p>Vật tư đóng gói không chỉ đơn thuần là công cụ bảo vệ hàng hóa trong quá trình vận chuyển, mà còn ảnh hưởng trực tiếp đến hình ảnh thương hiệu và trải nghiệm khách hàng.</p>

            <h3>Băng keo đóng thùng</h3>
            <p>Băng keo là vật tư không thể thiếu trong mọi quy trình đóng gói. Có nhiều loại băng keo với đặc tính khác nhau:</p>
            <ul>
                <li><strong>Băng keo trong (OPP):</strong> Phổ biến nhất, giá rẻ, độ dính trung bình</li>
                <li><strong>Băng keo nâu (Kraft):</strong> Chịu lực tốt, phù hợp hàng nặng</li>
                <li><strong>Băng keo in logo:</strong> Tăng tính chuyên nghiệp, quảng bá thương hiệu</li>
                <li><strong>Băng keo hai mặt:</strong> Dùng để gắn kết các bộ phận đóng gói</li>
            </ul>

            <h3>Màng PE (Polyethylene)</h3>
            <p>Màng PE là loại màng nhựa co giãn, thường dùng để bọc pallet hoặc nhóm các thùng carton lại với nhau.</p>
            <ul>
                <li><strong>Màng PE cuộn tay:</strong> Phù hợp với khối lượng nhỏ, dễ sử dụng</li>
                <li><strong>Màng PE cuộn máy:</strong> Dùng cho quy mô lớn, tiết kiệm thời gian</li>
                <li><strong>Màng PE đen:</strong> Bảo mật cao, chống nhìn thấy bên trong</li>
            </ul>

            <h3>Giấy bọc hàng và bong bóng khí</h3>
            <p>Dùng để đệm và bảo vệ hàng hóa dễ vỡ, tránh va đập trong quá trình vận chuyển.</p>
            <ul>
                <li><strong>Giấy bọc khô:</strong> Thân thiện môi trường, dễ tái chế</li>
                <li><strong>Bong bóng khí:</strong> Bảo vệ tốt nhất cho hàng dễ vỡ</li>
                <li><strong>Xốp PE:</strong> Đệm cứng, bảo vệ góc cạnh</li>
            </ul>

            <h3>Thùng carton</h3>
            <p>Lựa chọn đúng loại thùng carton giúp giảm chi phí và bảo vệ hàng tốt hơn:</p>
            <ul>
                <li><strong>Carton 3 lớp:</strong> Hàng nhẹ, khoảng cách ngắn</li>
                <li><strong>Carton 5 lớp:</strong> Hàng trung bình, vận chuyển xa</li>
                <li><strong>Carton 7 lớp:</strong> Hàng nặng, xuất khẩu</li>
            </ul>

            <blockquote>
                "Đầu tư vào vật tư đóng gói chất lượng không chỉ bảo vệ hàng hóa mà còn thể hiện sự chuyên nghiệp của doanh nghiệp" - Chuyên gia Logistics
            </blockquote>

            <h3>Tiêu chí lựa chọn</h3>
            <p>Khi chọn vật tư đóng gói, cần cân nhắc: tính chất hàng hóa, khoảng cách vận chuyển, điều kiện thời tiết, ngân sách và yêu cầu về môi trường. Nên thử nghiệm trước khi đặt hàng số lượng lớn.</p>
        `,
        tags: ["Đóng gói", "Băng keo", "Màng PE", "Carton", "Logistics"],
    },
    {
        id: 4,
        title: "Pallet gỗ vs Pallet nhựa: So sánh chi tiết",
        category: "pallet",
        categoryName: "Pallet",
        excerpt:
            "Phân tích ưu nhược điểm của từng loại pallet để giúp doanh nghiệp đưa ra quyết định đúng đắn cho nhu cầu sử dụng...",
        image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
        date: "08/01/2025",
        author: "Phạm Thị D",
        readTime: "8 phút đọc",
        content: `
            <h2>Giới thiệu về Pallet gỗ và Pallet nhựa</h2>
            <p>Pallet là công cụ quan trọng trong logistics và quản lý kho. Hai loại phổ biến nhất là pallet gỗ và pallet nhựa, mỗi loại có ưu và nhược điểm riêng.</p>

            <h3>Pallet gỗ - Lựa chọn truyền thống</h3>
            <p><strong>Ưu điểm:</strong></p>
            <ul>
                <li>Giá thành rẻ, phù hợp với ngân sách hạn chế</li>
                <li>Dễ sửa chữa khi bị hỏng</li>
                <li>Độ ma sát cao, hàng hóa ít bị trượt</li>
                <li>Có thể tái chế thành sản phẩm khác</li>
                <li>Tải trọng tốt trong điều kiện khô ráo</li>
            </ul>
            <p><strong>Nhược điểm:</strong></p>
            <ul>
                <li>Tuổi thọ ngắn (2-3 năm), dễ hỏng khi gặp ẩm</li>
                <li>Nặng hơn pallet nhựa (20-25kg)</li>
                <li>Có nguy cơ mối mọt, nấm mốc</li>
                <li>Có đinh, gai gây nguy hiểm cho công nhân</li>
                <li>Khó vệ sinh, không phù hợp ngành thực phẩm</li>
            </ul>

            <h3>Pallet nhựa - Giải pháp hiện đại</h3>
            <p><strong>Ưu điểm:</strong></p>
            <ul>
                <li>Tuổi thọ cao (10+ năm), bền với mọi thời tiết</li>
                <li>Nhẹ hơn pallet gỗ (6-8kg), tiết kiệm chi phí vận chuyển</li>
                <li>Chống ẩm, chống hóa chất tuyệt đối</li>
                <li>Vệ sinh dễ dàng, phù hợp tiêu chuẩn GMP</li>
                <li>An toàn, không có đinh hay mảnh vụn</li>
                <li>100% tái chế được</li>
            </ul>
            <p><strong>Nhược điểm:</strong></p>
            <ul>
                <li>Giá ban đầu cao hơn (1.5-2 lần)</li>
                <li>Khó sửa chữa khi bị hỏng</li>
                <li>Độ ma sát thấp, cần dùng thêm màng PE</li>
                <li>Có thể biến dạng ở nhiệt độ cao</li>
            </ul>

            <h3>Bảng so sánh chi tiết</h3>
            <p><strong>Về giá cả:</strong></p>
            <ul>
                <li>Pallet gỗ: 150.000 - 300.000 VNĐ</li>
                <li>Pallet nhựa: 300.000 - 600.000 VNĐ</li>
            </ul>
            <p><strong>Về tuổi thọ:</strong></p>
            <ul>
                <li>Pallet gỗ: 2-3 năm (điều kiện tốt)</li>
                <li>Pallet nhựa: 10-15 năm</li>
            </ul>
            <p><strong>Về trọng lượng:</strong></p>
            <ul>
                <li>Pallet gỗ: 20-25kg</li>
                <li>Pallet nhựa: 6-10kg</li>
            </ul>

            <h3>Nên chọn loại nào?</h3>
            <p><strong>Chọn Pallet gỗ khi:</strong></p>
            <ul>
                <li>Ngân sách hạn chế</li>
                <li>Sử dụng một lần hoặc ngắn hạn</li>
                <li>Không yêu cầu cao về vệ sinh</li>
                <li>Xuất khẩu (một số nước yêu cầu xử lý nhiệt)</li>
            </ul>
            <p><strong>Chọn Pallet nhựa khi:</strong></p>
            <ul>
                <li>Sử dụng lâu dài, đầu tư dài hạn</li>
                <li>Ngành thực phẩm, dược phẩm (yêu cầu vệ sinh cao)</li>
                <li>Môi trường ẩm ướt, hóa chất</li>
                <li>Cần giảm trọng lượng để tiết kiệm chi phí vận chuyển</li>
                <li>Quan tâm đến an toàn lao động</li>
            </ul>

            <blockquote>
                "Mặc dù pallet nhựa có giá cao hơn, nhưng khi tính toán ROI trong 5 năm, chúng tiết kiệm hơn 30% so với pallet gỗ" - Phân tích từ Hiệp hội Logistics Việt Nam
            </blockquote>
        `,
        tags: ["Pallet", "So sánh", "Gỗ", "Nhựa", "Logistics"],
    },
    {
        id: 5,
        title: "Công nghệ IoT trong quản lý kho bãi hiện đại",
        category: "trend",
        categoryName: "Xu Hướng",
        excerpt:
            "Ứng dụng cảm biến thông minh và AI đang thay đổi cách thức quản lý kho bãi, giúp tối ưu hóa không gian và giảm thất thoát...",
        image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
        date: "05/01/2025",
        author: "Hoàng Văn E",
        readTime: "10 phút đọc",
        content: `
            <h2>IoT đang cách mạng hóa ngành Logistics</h2>
            <p>Internet of Things (IoT) không còn là công nghệ tương lai mà đã trở thành hiện thực trong quản lý kho bãi. Các cảm biến thông minh và hệ thống AI đang giúp doanh nghiệp tối ưu hóa hoạt động và tiết kiệm chi phí đáng kể.</p>

            <h3>Cảm biến RFID trên Pallet</h3>
            <p>Công nghệ RFID (Radio Frequency Identification) gắn trên pallet cho phép theo dõi vị trí và trạng thái hàng hóa theo thời gian thực.</p>
            <ul>
                <li>Theo dõi tự động vị trí pallet trong kho</li>
                <li>Cảnh báo khi hàng hóa di chuyển không đúng quy trình</li>
                <li>Giảm thời gian kiểm kê từ ngày xuống còn vài giờ</li>
                <li>Tỷ lệ chính xác lên đến 99.9%</li>
            </ul>

            <h3>Cảm biến nhiệt độ và độ ẩm</h3>
            <p>Đặc biệt quan trọng với hàng hóa nhạy cảm như thực phẩm, dược phẩm:</p>
            <ul>
                <li>Giám sát 24/7 điều kiện bảo quản</li>
                <li>Cảnh báo ngay khi có bất thường</li>
                <li>Lưu trữ dữ liệu để truy xuất nguồn gốc</li>
                <li>Tuân thủ các tiêu chuẩn quốc tế</li>
            </ul>

            <h3>Hệ thống WMS thông minh</h3>
            <p>Warehouse Management System (WMS) kết hợp AI giúp:</p>
            <ul>
                <li>Tự động phân bổ vị trí lưu trữ tối ưu</li>
                <li>Dự đoán nhu cầu và đề xuất nhập hàng</li>
                <li>Tối ưu hóa lộ trình di chuyển trong kho</li>
                <li>Phân tích hiệu suất và đề xuất cải tiến</li>
            </ul>

            <h3>Robot và xe tự hành (AGV)</h3>
            <p>Các robot AGV (Automated Guided Vehicle) đang được ứng dụng ngày càng rộng rãi:</p>
            <ul>
                <li>Di chuyển pallet tự động giữa các khu vực</li>
                <li>Hoạt động 24/7 không cần nghỉ ngơi</li>
                <li>Giảm 70% chi phí nhân công</li>
                <li>An toàn hơn, giảm tai nạn lao động</li>
            </ul>

            <h3>Lợi ích thực tế</h3>
            <p>Các doanh nghiệp triển khai IoT trong kho bãi đã ghi nhận:</p>
            <ul>
                <li>Giảm 35% thời gian tìm kiếm hàng hóa</li>
                <li>Tăng 40% hiệu suất sử dụng không gian kho</li>
                <li>Giảm 25% chi phí vận hành</li>
                <li>Giảm 90% sai sót trong kiểm kê</li>
                <li>Cải thiện 50% tốc độ xử lý đơn hàng</li>
            </ul>

            <blockquote>
                "Sau khi triển khai hệ thống IoT, chúng tôi tiết kiệm được 2 tỷ đồng mỗi năm chỉ riêng từ việc tối ưu không gian kho" - Giám đốc Logistics, Tập đoàn XYZ
            </blockquote>

            <h3>Chi phí đầu tư</h3>
            <p>Mặc dù chi phí ban đầu khá cao (từ 500 triệu đến vài tỷ đồng tùy quy mô), nhưng thời gian hoàn vốn thường chỉ từ 18-24 tháng nhờ tiết kiệm chi phí vận hành.</p>

            <h3>Xu hướng tương lai</h3>
            <p>Trong 3-5 năm tới, dự kiến sẽ có thêm:</p>
            <ul>
                <li>Drone kiểm kê tự động</li>
                <li>AI dự đoán chính xác nhu cầu</li>
                <li>Blockchain theo dõi chuỗi cung ứng</li>
                <li>5G tăng tốc độ truyền dữ liệu</li>
            </ul>
        `,
        tags: ["IoT", "Công nghệ", "Kho bãi", "AI", "Tự động hóa"],
    },
    {
        id: 6,
        title: "Tiêu chuẩn an toàn khi sử dụng thùng nhựa công nghiệp",
        category: "plastic",
        categoryName: "Thùng Nhựa",
        excerpt:
            "Hướng dẫn chi tiết về các tiêu chuẩn an toàn lao động và quy định khi sử dụng thùng nhựa trong môi trường công nghiệp...",
        image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
        date: "03/01/2025",
        author: "Ngô Thị F",
        readTime: "6 phút đọc",
        content: `
            <h2>Tầm quan trọng của an toàn lao động</h2>
            <p>Thùng nhựa công nghiệp tuy là công cụ hỗ trợ đắc lực, nhưng nếu sử dụng không đúng cách có thể gây ra tai nạn lao động. Việc tuân thủ các tiêu chuẩn an toàn là bắt buộc.</p>

            <h3>Kiểm tra trước khi sử dụng</h3>
            <ul>
                <li><strong>Kiểm tra bề mặt:</strong> Không có vết nứt, vỡ hay sứt mẻ</li>
                <li><strong>Kiểm tra bánh xe:</strong> Xoay trơn tru, không kẹt</li>
                <li><strong>Kiểm tra tay cầm:</strong> Chắc chắn, không bị lỏng</li>
                <li><strong>Kiểm tra đáy thùng:</strong> Không bị võng, cong vênh</li>
                <li><strong>Kiểm tra trọng tải:</strong> Ghi rõ trên thùng, không vượt quá</li>
            </ul>

            <h3>Nguyên tắc xếp hàng an toàn</h3>
            <ul>
                <li>Hàng nặng để dưới, hàng nhẹ để trên</li>
                <li>Không xếp chồng quá 3 tầng nếu không có giá đỡ</li>
                <li>Phân bổ trọng lượng đều trên bề mặt</li>
                <li>Để hàng dễ vỡ ở giữa, có đệm bảo vệ</li>
                <li>Cố định hàng hóa bằng dây đai hoặc màng PE</li>
            </ul>

            <h3>Quy định về vận chuyển</h3>
            <ul>
                <li>Đẩy thùng có bánh xe, không kéo</li>
                <li>Giữ tầm nhìn khi di chuyển</li>
                <li>Đi chậm ở góc khuất và lối đi hẹp</li>
                <li>Không chở người hoặc leo trèo lên thùng</li>
                <li>Đỗ xe ở nơi quy định, không gây cản trở</li>
            </ul>

            <h3>Bảo quản và vệ sinh</h3>
            <ul>
                <li>Vệ sinh thường xuyên bằng nước xà phòng</li>
                <li>Tránh để ngoài trời nắng mưa lâu ngày</li>
                <li>Không để gần nguồn nhiệt hoặc hóa chất ăn mòn</li>
                <li>Sắp xếp gọn gàng khi không sử dụng</li>
                <li>Thay thế ngay khi phát hiện hư hỏng</li>
            </ul>

            <h3>Tiêu chuẩn màu sắc</h3>
            <p>Nhiều nơi áp dụng mã màu để phân loại:</p>
            <ul>
                <li><strong>Xanh dương:</strong> Hàng hóa chung</li>
                <li><strong>Xanh lá:</strong> Hàng hóa được tái chế</li>
                <li><strong>Vàng:</strong> Nguy cơ trung bình</li>
                <li><strong>Đỏ:</strong> Chất nguy hiểm</li>
                <li><strong>Trắng:</strong> Thực phẩm, dược phẩm</li>
            </ul>

            <h3>Đào tạo nhân viên</h3>
            <p>Doanh nghiệp cần:</p>
            <ul>
                <li>Tổ chức khóa đào tạo an toàn lao động định kỳ</li>
                <li>Hướng dẫn cách sử dụng đúng từng loại thùng</li>
                <li>Phổ biến quy định xử lý sự cố</li>
                <li>Kiểm tra định kỳ kiến thức nhân viên</li>
                <li>Khen thưởng hành vi an toàn</li>
            </ul>

            <blockquote>
                "90% tai nạn liên quan đến thùng nhựa là do không tuân thủ quy trình an toàn, hoàn toàn có thể phòng tránh" - Cục An toàn Lao động
            </blockquote>

            <h3>Xử lý sự cố</h3>
            <p>Khi gặp sự cố:</p>
            <ul>
                <li>Dừng ngay việc sử dụng</li>
                <li>Báo cáo cho quản lý trực tiếp</li>
                <li>Cách ly khu vực nguy hiểm</li>
                <li>Ghi chép đầy đủ vào sổ theo dõi</li>
                <li>Rút kinh nghiệm và khắc phục</li>
            </ul>
        `,
        tags: ["An toàn", "Tiêu chuẩn", "Lao động", "Thùng nhựa", "Quy định"],
    },
];

// ===== DOM ELEMENTS =====
const newsGrid = document.getElementById("newsGrid");
const newsListView = document.getElementById("newsListView");
const newsDetailView = document.getElementById("newsDetailView");
const backBtn = document.getElementById("backBtn");
const filterBtns = document.querySelectorAll(".filter-btn");
const breadcrumbCategory = document.querySelector(".breadcrumb-category");

// ===== INITIAL RENDER =====
let currentCategory = "all";

function renderNewsList(category = "all") {
    const filteredNews =
        category === "all"
            ? newsData
            : newsData.filter((news) => news.category === category);

    newsGrid.innerHTML = filteredNews
        .map(
            (news) => `
        <article class="news-card" data-id="${news.id}">
            <div class="news-card-image">
                <img src="${news.image}" alt="${news.title}">
            </div>
            <div class="news-card-content">
                <span class="news-category">${news.categoryName}</span>
                <h3 class="news-card-title">${news.title}</h3>
                <p class="news-card-excerpt">${news.excerpt}</p>
                <div class="news-card-meta">
                    <span class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 4V8L10.5 9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        ${news.date}
                    </span>
                    <span class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M2 5.33333C2 4.59695 2.59695 4 3.33333 4H12.6667C13.403 4 14 4.59695 14 5.33333V12.6667C14 13.403 13.403 14 12.6667 14H3.33333C2.59695 14 2 13.403 2 12.6667V5.33333Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M5.33333 2V4M10.6667 2V4M2 7.33333H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        ${news.readTime}
                    </span>
                </div>
            </div>
        </article>
    `
        )
        .join("");

    // Add click event to news cards
    document.querySelectorAll(".news-card").forEach((card) => {
        card.addEventListener("click", () => {
            const newsId = parseInt(card.dataset.id);
            showNewsDetail(newsId);
        });
    });
}

function showNewsDetail(id) {
    const news = newsData.find((n) => n.id === id);
    if (!news) return;

    // Update breadcrumb
    breadcrumbCategory.textContent = news.categoryName;

    // Populate detail view
    document.getElementById("detailCategory").textContent = news.categoryName;
    document.getElementById("detailTitle").textContent = news.title;
    document.getElementById("detailDate").textContent = news.date;
    document.getElementById("detailAuthor").textContent = news.author;
    document.getElementById("detailReadTime").textContent = news.readTime;
    document.getElementById("detailImage").src = news.image;
    document.getElementById("detailImage").alt = news.title;
    document.getElementById("detailContent").innerHTML = news.content;

    // Render tags
    document.getElementById("detailTags").innerHTML = news.tags
        .map((tag) => `<span class="tag">#${tag}</span>`)
        .join("");

    // Render related news (exclude current news, max 3)
    const relatedNews = newsData
        .filter((n) => n.id !== id && n.category === news.category)
        .slice(0, 3);

    document.getElementById("relatedGrid").innerHTML = relatedNews
        .map(
            (related) => `
        <article class="news-card" data-id="${related.id}">
            <div class="news-card-image">
                <img src="${related.image}" alt="${related.title}">
            </div>
            <div class="news-card-content">
                <span class="news-category">${related.categoryName}</span>
                <h3 class="news-card-title">${related.title}</h3>
                <p class="news-card-excerpt">${related.excerpt}</p>
                <div class="news-card-meta">
                    <span class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 4V8L10.5 9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        ${related.date}
                    </span>
                </div>
            </div>
        </article>
    `
        )
        .join("");

    // Add click event to related news
    document.querySelectorAll("#relatedGrid .news-card").forEach((card) => {
        card.addEventListener("click", () => {
            const newsId = parseInt(card.dataset.id);
            showNewsDetail(newsId);
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    // Show detail view, hide list view
    newsListView.style.display = "none";
    newsDetailView.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showNewsList() {
    newsDetailView.style.display = "none";
    newsListView.style.display = "block";
    breadcrumbCategory.textContent = "Tin tức";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== EVENT LISTENERS =====

// Filter buttons
filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        renderNewsList(currentCategory);
    });
});

// Back button
backBtn.addEventListener("click", showNewsList);

// Initial render
renderNewsList();
