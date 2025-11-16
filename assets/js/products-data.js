// Dữ liệu sản phẩm cho website 5SVIETNAM
const productsData = {
    pallet: {
        title: "Pallet Nhựa",
        description: "Pallet nhựa là giải pháp lưu trữ và vận chuyển hàng hóa hiện đại, thay thế hoàn hảo cho pallet gỗ truyền thống. Với độ bền cao, khả năng chịu lực tốt và thân thiện với môi trường, pallet nhựa đang trở thành lựa chọn hàng đầu của các doanh nghiệp logistics, kho bãi, nhà máy sản xuất.",
        manufacturing: "Pallet nhựa của 5SVIETNAM được sản xuất từ nguyên liệu nhựa HDPE, PP chất lượng cao, qua quy trình ép phun công nghệ hiện đại từ Nhật Bản và Châu Âu. Mỗi sản phẩm đều trải qua kiểm định nghiêm ngặt về độ bền, khả năng chịu lực và an toàn sử dụng trước khi đến tay khách hàng. Quy trình sản xuất khép kín, đảm bảo chất lượng đồng đều cho từng lô hàng.",
        highlights: [
            "Độ bền cao, tuổi thọ lên đến 5-10 năm",
            "Chịu lực tốt từ 500kg đến 2000kg",
            "Chống thấm nước, không thấm mùi",
            "Không bị mối mọt, nấm mốc",
            "100% tái chế được, thân thiện môi trường",
            "Dễ dàng vệ sinh, bảo quản",
            "Nhiều màu sắc và kích thước đa dạng",
            "Phù hợp xuất khẩu, đạt chuẩn ISPM-15"
        ],
        priceTable: [
            { name: "Pallet nhựa 1100x1100mm", size: "1100 x 1100 x 150mm", weight: "8-12kg", capacity: "1000kg", price: "Liên hệ" },
            { name: "Pallet nhựa 1200x1000mm", size: "1200 x 1000 x 150mm", weight: "9-13kg", capacity: "1200kg", price: "850.000đ" },
            { name: "Pallet nhựa 1200x800mm", size: "1200 x 800 x 150mm", weight: "7-10kg", capacity: "800kg", price: "720.000đ" },
            { name: "Pallet nhựa chân sắt", size: "1200 x 1000 x 150mm", weight: "15-18kg", capacity: "2000kg", price: "1.200.000đ" },
            { name: "Pallet nhựa 2 mặt", size: "1100 x 1100 x 150mm", weight: "12-15kg", capacity: "1500kg", price: "1.350.000đ" },
            { name: "Pallet nhựa liền khối", size: "1200 x 1000 x 140mm", weight: "10-12kg", capacity: "1000kg", price: "890.000đ" },
            { name: "Pallet nhựa có thanh ngang", size: "1100 x 1100 x 150mm", weight: "9-11kg", capacity: "1200kg", price: "950.000đ" },
            { name: "Pallet nhựa xuất khẩu", size: "1200 x 800 x 150mm", weight: "8-10kg", capacity: "900kg", price: "780.000đ" }
        ],
        products: [
            {
                id: 1,
                name: "Pallet nhựa 1100x1100mm",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "Liên hệ",
                priceNum: 0,
                description: "Pallet nhựa kích thước chuẩn 1100x1100mm, phù hợp cho kho bãi, vận chuyển hàng hóa",
                featured: true
            },
            {
                id: 2,
                name: "Pallet nhựa 1200x1000mm",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "850.000đ",
                priceNum: 850000,
                description: "Pallet nhựa kích thước 1200x1000mm, chịu lực tốt, phổ biến nhất",
                featured: true
            },
            {
                id: 3,
                name: "Pallet nhựa chân sắt",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "1.200.000đ",
                priceNum: 1200000,
                description: "Pallet nhựa chân sắt, chịu lực cao đến 2000kg, độ bền vượt trội",
                featured: true
            },
            {
                id: 4,
                name: "Pallet nhựa 1200x800mm",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "720.000đ",
                priceNum: 720000,
                description: "Pallet nhựa kích thước nhỏ gọn, tiết kiệm không gian",
                featured: false
            },
            {
                id: 5,
                name: "Pallet nhựa 2 mặt",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "1.350.000đ",
                priceNum: 1350000,
                description: "Pallet nhựa 2 mặt, sử dụng được cả hai phía, linh hoạt",
                featured: false
            },
            {
                id: 6,
                name: "Pallet nhựa liền khối",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "890.000đ",
                priceNum: 890000,
                description: "Pallet nhựa liền khối, không có khe hở, dễ vệ sinh",
                featured: false
            },
            {
                id: 7,
                name: "Pallet nhựa có thanh ngang",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "950.000đ",
                priceNum: 950000,
                description: "Pallet nhựa có thanh ngang gia cố, tăng độ chắc chắn",
                featured: false
            },
            {
                id: 8,
                name: "Pallet nhựa xuất khẩu",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "780.000đ",
                priceNum: 780000,
                description: "Pallet nhựa đạt chuẩn xuất khẩu ISPM-15, không cần xông hơi",
                featured: false
            },
            {
                id: 9,
                name: "Pallet nhựa màu xanh",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "870.000đ",
                priceNum: 870000,
                description: "Pallet nhựa màu xanh, dễ nhận diện, phân loại hàng hóa",
                featured: false
            },
            {
                id: 10,
                name: "Pallet nhựa màu đen",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "830.000đ",
                priceNum: 830000,
                description: "Pallet nhựa màu đen, sang trọng, ít bám bẩn",
                featured: false
            },
            {
                id: 11,
                name: "Pallet nhựa chữ nhật",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "760.000đ",
                priceNum: 760000,
                description: "Pallet nhựa hình chữ nhật, tối ưu không gian xếp hàng",
                featured: false
            },
            {
                id: 12,
                name: "Pallet nhựa có bánh xe",
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=600&fit=crop",
                price: "1.450.000đ",
                priceNum: 1450000,
                description: "Pallet nhựa có bánh xe, dễ dàng di chuyển trong kho",
                featured: false
            }
        ]
    },
    
    packaging: {
        title: "Vật Tư Đóng Gói",
        description: "Vật tư đóng gói chất lượng cao là yếu tố then chốt đảm bảo hàng hóa được bảo vệ an toàn trong quá trình vận chuyển và lưu trữ. 5SVIETNAM cung cấp đầy đủ các loại vật tư đóng gói từ băng dính, màng PE, màng xốp hơi đến dây đai nhựa, đáp ứng mọi nhu cầu đóng gói của doanh nghiệp.",
        manufacturing: "Các sản phẩm vật tư đóng gói của chúng tôi được nhập khẩu và sản xuất từ các nhà máy uy tín, đạt chuẩn chất lượng quốc tế. Băng dính có độ dính cao, không bong tróc; màng PE co giãn tốt, bám chặt; màng xốp hơi chống sốc hiệu quả. Tất cả đều được kiểm tra chất lượng kỹ lưỡng trước khi xuất xưởng.",
        highlights: [
            "Chất lượng cao, độ bám dính tốt",
            "Đa dạng kích thước và loại sản phẩm",
            "Giá cả cạnh tranh, chiết khấu số lượng",
        "Chống tia UV, sử dụng ngoài trời",
            "Xếp chồng được, tiết kiệm không gian",
            "Nhiều màu sắc, dễ phân loại",
            "Có tay cầm, bánh xe di chuyển thuận tiện",
            "An toàn thực phẩm, không độc hại"
        ],
        priceTable: [
            { name: "Thùng nhựa có nắp 60L", size: "600 x 400 x 350mm", capacity: "60 lít", weight: "3.5kg", price: "450.000đ" },
            { name: "Thùng nhựa bánh xe 100L", size: "700 x 500 x 450mm", capacity: "100 lít", weight: "6kg", price: "850.000đ" },
            { name: "Thùng nhựa công nghiệp 150L", size: "900 x 600 x 500mm", capacity: "150 lít", weight: "8kg", price: "1.200.000đ" },
            { name: "Thùng nhựa đặc 40L", size: "500 x 350 x 300mm", capacity: "40 lít", weight: "2.5kg", price: "320.000đ" },
            { name: "Thùng nhựa rỗng 80L", size: "650 x 450 x 400mm", capacity: "80 lít", weight: "4kg", price: "550.000đ" },
            { name: "Thùng nhựa vuông 120L", size: "800 x 600 x 450mm", capacity: "120 lít", weight: "7kg", price: "980.000đ" },
            { name: "Thùng nhựa chữ nhật 70L", size: "700 x 400 x 350mm", capacity: "70 lít", weight: "4.5kg", price: "580.000đ" },
            { name: "Thùng nhựa có quai xách 50L", size: "550 x 400 x 320mm", capacity: "50 lít", weight: "3kg", price: "420.000đ" }
        ],
        products: [
            {
                id: 1,
                name: "Thùng nhựa có nắp 60L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "450.000đ",
                priceNum: 450000,
                description: "Thùng nhựa có nắp 60L, bảo vệ hàng hóa khỏi bụi bẩn",
                featured: true
            },
            {
                id: 2,
                name: "Thùng nhựa bánh xe 100L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "850.000đ",
                priceNum: 850000,
                description: "Thùng nhựa có bánh xe, di chuyển dễ dàng trong kho",
                featured: true
            },
            {
                id: 3,
                name: "Thùng nhựa công nghiệp 150L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "1.200.000đ",
                priceNum: 1200000,
                description: "Thùng nhựa công nghiệp dung tích lớn 150L",
                featured: true
            },
            {
                id: 4,
                name: "Thùng nhựa đặc 40L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "320.000đ",
                priceNum: 320000,
                description: "Thùng nhựa đặc 40L, chắc chắn, bền bỉ",
                featured: false
            },
            {
                id: 5,
                name: "Thùng nhựa rỗng 80L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "550.000đ",
                priceNum: 550000,
                description: "Thùng nhựa rỗng 80L, thoát nước tốt",
                featured: false
            },
            {
                id: 6,
                name: "Thùng nhựa vuông 120L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "980.000đ",
                priceNum: 980000,
                description: "Thùng nhựa vuông, tối ưu không gian lưu trữ",
                featured: false
            },
            {
                id: 7,
                name: "Thùng nhựa chữ nhật 70L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "580.000đ",
                priceNum: 580000,
                description: "Thùng nhựa chữ nhật, dễ xếp chồng",
                featured: false
            },
            {
                id: 8,
                name: "Thùng nhựa có quai xách 50L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "420.000đ",
                priceNum: 420000,
                description: "Thùng nhựa có quai xách, dễ mang theo",
                featured: false
            },
            {
                id: 9,
                name: "Thùng nhựa màu xanh 90L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "650.000đ",
                priceNum: 650000,
                description: "Thùng nhựa màu xanh, phân loại rõ ràng",
                featured: false
            },
            {
                id: 10,
                name: "Thùng nhựa có lỗ thoát nước 60L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "480.000đ",
                priceNum: 480000,
                description: "Thùng nhựa có lỗ thoát nước, phù hợp rau củ",
                featured: false
            },
            {
                id: 11,
                name: "Thùng nhựa nắp kín 110L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "920.000đ",
                priceNum: 920000,
                description: "Thùng nhựa nắp kín, bảo quản thực phẩm",
                featured: false
            },
            {
                id: 12,
                name: "Thùng nhựa xếp chồng 75L",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=600&fit=crop",
                price: "620.000đ",
                priceNum: 620000,
                description: "Thùng nhựa xếp chồng, tiết kiệm diện tích kho",
                featured: false
            }
        ]
    }
};// Dữ liệu sản phẩm cho website 5SVIETNAM
