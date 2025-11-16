// Category Page JavaScript
$(document).ready(function () {
    // Lấy category từ URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get("category") || "pallet";

    // Biến global
    let currentPage = 1;
    const itemsPerPage = 9;
    let currentSort = "default";
    let allProducts = [];
    let filteredProducts = [];

    // Load dữ liệu và khởi tạo trang
    function initPage() {
        if (typeof productsData === "undefined" || !productsData[category]) {
            showError();
            return;
        }

        const categoryData = productsData[category];
        allProducts = categoryData.products;
        filteredProducts = [...allProducts];

        // Cập nhật tiêu đề và thông tin
        updatePageInfo(categoryData);

        // Hiển thị sản phẩm
        renderProducts();

        // Hiển thị phân trang
        renderPagination();

        // Hiển thị thông tin mô tả
        renderCategoryInfo(categoryData);

        // Hiển thị bảng giá
        renderPriceTable(categoryData);
    }

    // Cập nhật thông tin trang
    function updatePageInfo(data) {
        $(".category-title").text(data.title);
        $(".category-description").text(data.description);
        $(".breadcrumb-category").text(data.title);
        document.title = `${data.title} - 5SVIETNAM`;
    }

    // Hiển thị sản phẩm
    function renderProducts() {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const productsToShow = filteredProducts.slice(startIndex, endIndex);

        const $container = $("#products-container");
        $container.empty();

        if (productsToShow.length === 0) {
            $container.html(`
                <div class="col-12">
                    <div class="no-products">
                        <i class="fas fa-box-open"></i>
                        <h3>Không tìm thấy sản phẩm</h3>
                        <p>Vui lòng thử lại với bộ lọc khác</p>
                    </div>
                </div>
            `);
            return;
        }

        productsToShow.forEach((product) => {
            const productHTML = `
                <div class="col-lg-4 col-md-6 col-sm-6 product-item">
                    <div class="product-card-full">
                        ${
                            product.featured
                                ? '<span class="product-badge">Nổi bật</span>'
                                : ""
                        }
                        <div class="product-image-wrapper">
                            <img src="${product.image}" alt="${product.name}">
                        </div>
                        <div class="product-details">
                            <h3 class="product-title">${product.name}</h3>
                            <p class="product-description">${
                                product.description
                            }</p>
                            <div class="product-price-section">
                                <div class="product-price-full">${
                                    product.price
                                }</div>
                                <div class="product-actions">
                                    <button class="btn-detail" onclick="viewProductDetail(${
                                        product.id
                                    }, '${category}')">
                                        <i class="fas fa-info-circle"></i> Chi tiết
                                    </button>
                                    <button class="btn-contact" onclick="contactForProduct('${
                                        product.name
                                    }')">
                                        <i class="fas fa-phone"></i> Liên hệ
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            $container.append(productHTML);
        });

        // Cập nhật số lượng kết quả
        $(".result-count").text(
            `Hiển thị ${startIndex + 1}-${Math.min(
                endIndex,
                filteredProducts.length
            )} trong tổng số ${filteredProducts.length} sản phẩm`
        );

        // Scroll to top
        $("html, body").animate(
            {
                scrollTop: $(".products-grid-section").offset().top - 100,
            },
            500
        );
    }

    // Hiển thị phân trang
    function renderPagination() {
        const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
        const $pagination = $(".pagination");
        $pagination.empty();

        if (totalPages <= 1) {
            $(".pagination-section").hide();
            return;
        }

        $(".pagination-section").show();

        // Nút Previous
        if (currentPage > 1) {
            $pagination.append(`
                <li><a href="#" data-page="${
                    currentPage - 1
                }"><i class="fas fa-chevron-left"></i></a></li>
            `);
        }

        // Các số trang
        for (let i = 1; i <= totalPages; i++) {
            if (
                i === 1 ||
                i === totalPages ||
                (i >= currentPage - 2 && i <= currentPage + 2)
            ) {
                if (i === currentPage) {
                    $pagination.append(
                        `<li class="active"><span>${i}</span></li>`
                    );
                } else {
                    $pagination.append(
                        `<li><a href="#" data-page="${i}">${i}</a></li>`
                    );
                }
            } else if (i === currentPage - 3 || i === currentPage + 3) {
                $pagination.append(`<li><span>...</span></li>`);
            }
        }

        // Nút Next
        if (currentPage < totalPages) {
            $pagination.append(`
                <li><a href="#" data-page="${
                    currentPage + 1
                }"><i class="fas fa-chevron-right"></i></a></li>
            `);
        }

        // Event click cho pagination
        $pagination.find("a").click(function (e) {
            e.preventDefault();
            currentPage = parseInt($(this).data("page"));
            renderProducts();
            renderPagination();
        });
    }

    // Sắp xếp sản phẩm
    $("#sortSelect").change(function () {
        currentSort = $(this).val();

        switch (currentSort) {
            case "name-asc":
                filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case "name-desc":
                filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case "price-asc":
                filteredProducts.sort((a, b) => a.priceNum - b.priceNum);
                break;
            case "price-desc":
                filteredProducts.sort((a, b) => b.priceNum - a.priceNum);
                break;
            case "featured":
                filteredProducts.sort((a, b) => {
                    if (a.featured && !b.featured) return -1;
                    if (!a.featured && b.featured) return 1;
                    return 0;
                });
                break;
            default:
                filteredProducts = [...allProducts];
        }

        currentPage = 1;
        renderProducts();
        renderPagination();
    });

    // Hiển thị thông tin danh mục
    function renderCategoryInfo(data) {
        const infoHTML = `
            <div class="row">
                <div class="col-12">
                    <h2>${data.title} - Sản phẩm chất lượng cao</h2>
                    <p>${data.description}</p>
                    
                    <h3><i class="fas fa-industry"></i> Quy trình sản xuất</h3>
                    <p>${data.manufacturing}</p>
                    
                    <h3><i class="fas fa-star"></i> Điểm nổi bật</h3>
                    <ul>
                        ${data.highlights
                            .map((item) => `<li>${item}</li>`)
                            .join("")}
                    </ul>
                </div>
            </div>
        `;
        $("#category-info-content").html(infoHTML);
    }

    // Hiển thị bảng giá
    function renderPriceTable(data) {
        let tableHTML = `
            <table class="price-table table">
                <thead>
                    <tr>
                        <th>Tên sản phẩm</th>
                        <th>Kích thước</th>
        `;

        // Thêm cột tùy theo danh mục
        if (category === "pallet") {
            tableHTML += `
                        <th>Trọng lượng</th>
                        <th>Chịu tải</th>
            `;
        } else if (category === "packaging") {
            tableHTML += `
                        <th>Số lượng/Thùng</th>
            `;
        } else if (category === "container") {
            tableHTML += `
                        <th>Dung tích</th>
                        <th>Trọng lượng</th>
            `;
        }

        tableHTML += `
                        <th>Giá</th>
                    </tr>
                </thead>
                <tbody>
        `;

        data.priceTable.forEach((item) => {
            tableHTML += `<tr>
                <td><strong>${item.name}</strong></td>
                <td>${item.size}</td>
            `;

            if (category === "pallet") {
                tableHTML += `
                    <td>${item.weight}</td>
                    <td>${item.capacity}</td>
                `;
            } else if (category === "packaging") {
                tableHTML += `
                    <td>${item.quantity || item.weight || "-"}</td>
                `;
            } else if (category === "container") {
                tableHTML += `
                    <td>${item.capacity}</td>
                    <td>${item.weight}</td>
                `;
            }

            tableHTML += `
                <td>${item.price}</td>
            </tr>`;
        });

        tableHTML += `
                </tbody>
            </table>
        `;

        $("#price-table-content").html(tableHTML);
    }

    // Hiển thị lỗi
    function showError() {
        $("#products-container").html(`
            <div class="col-12">
                <div class="no-products">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Không tìm thấy danh mục</h3>
                    <p>Danh mục bạn tìm kiếm không tồn tại</p>
                    <a href="../index.html" class="btn btn-primary">Về trang chủ</a>
                </div>
            </div>
        `);
    }

    // Khởi tạo trang
    initPage();
});

// Hàm xem chi tiết sản phẩm
function viewProductDetail(productId, category) {
    // Chuyển đến trang chi tiết sản phẩm
    window.location.href = `chi-tiet-san-pham.html?id=${productId}&category=${category}`;
}

// Hàm liên hệ cho sản phẩm
function contactForProduct(productName) {
    const phone = "0352231102";
    const message = `Xin chào, tôi muốn tư vấn về sản phẩm: ${productName}`;

    // Hiển thị modal hoặc chuyển đến trang liên hệ
    if (
        confirm(
            `Liên hệ tư vấn về "${productName}"?\n\nBạn có thể gọi trực tiếp: ${phone}`
        )
    ) {
        window.location.href = `tel:${phone}`;
    }
}
