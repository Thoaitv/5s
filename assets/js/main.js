// Load Header and Footer
$(document).ready(function () {
    // 👉 Xác định đường dẫn basePath (tự động nhận đúng)
    const basePath = window.location.pathname.includes("/pages/")
        ? "../includes/"
        : "includes/";

    // ==============================
    // Load header
    // ==============================
    $("#header-placeholder").load(`${basePath}header.html`, function () {
        // Set active menu item based on current page
        var currentPage =
            window.location.pathname.split("/").pop().replace(".html", "") ||
            "index";
        $(".nav-link").each(function () {
            var page = $(this).attr("data-page");
            if (
                page === "home" &&
                (currentPage === "index" || currentPage === "")
            ) {
                $(this).addClass("active");
            } else if (page && currentPage.includes(page)) {
                $(this).addClass("active");
            }
        });

        // Mobile navigation toggle
        $("#navToggle").click(function () {
            $("#mainNav").toggleClass("show");
        });

        // Search functionality
        $("#searchBtn").click(function () {
            var searchTerm = $("#searchInput").val();
            if (searchTerm) {
                alert(
                    "Tìm kiếm: " +
                        searchTerm +
                        "\n(Chức năng tìm kiếm sẽ được phát triển)"
                );
            }
        });

        $("#searchInput").keypress(function (e) {
            if (e.which === 13) {
                $("#searchBtn").click();
            }
        });
    });

    // ==============================
    // Load footer
    // ==============================
    $("#footer-placeholder").load(`${basePath}footer.html`);

    // ==============================
    // Back to top functionality
    // ==============================
    var backToTop = $("#backToTop");
    var backToTopMobile = $("#backToTopMobile");

    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            backToTop.addClass("show");
            backToTopMobile.addClass("show");
        } else {
            backToTop.removeClass("show");
            backToTopMobile.removeClass("show");
        }
    });

    backToTop.click(function () {
        $("html, body").animate({ scrollTop: 0 }, 800);
        return false;
    });

    backToTopMobile.click(function () {
        $("html, body").animate({ scrollTop: 0 }, 800);
        return false;
    });

    // ==============================
    // Mobile contact menu toggle
    // ==============================
    $("#mobileContactToggle").click(function () {
        $("#mobileContactMenu").toggleClass("active");
    });

    $("#mobileClose").click(function () {
        $("#mobileContactMenu").removeClass("active");
    });

    // Close mobile menu when clicking outside
    $(document).click(function (e) {
        if (
            !$(e.target).closest("#mobileContactToggle, #mobileContactMenu")
                .length
        ) {
            $("#mobileContactMenu").removeClass("active");
        }
    });

    // ==============================
    // Consultation form submission
    // ==============================
    $("#consultationForm").submit(function (e) {
        e.preventDefault();

        var fullName = $("#fullName").val();
        var phone = $("#phone").val();
        var email = $("#email").val();
        var message = $("#message").val();

        // Validate phone number
        var phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(phone)) {
            alert("Vui lòng nhập số điện thoại hợp lệ (10 số)");
            return false;
        }

        alert(
            "Cảm ơn bạn đã gửi yêu cầu!\n\nThông tin:\n" +
                "Họ tên: " +
                fullName +
                "\n" +
                "Số điện thoại: " +
                phone +
                "\n" +
                (email ? "Email: " + email + "\n" : "") +
                (message ? "Nội dung: " + message : "") +
                "\n\nChúng tôi sẽ liên hệ với bạn sớm nhất!"
        );

        this.reset();
    });

    // ==============================
    // Smooth scroll for anchor links
    // ==============================
    $('a[href^="#"]').on("click", function (e) {
        e.preventDefault();
        var target = $(this.getAttribute("href"));
        if (target.length) {
            $("html, body")
                .stop()
                .animate(
                    {
                        scrollTop: target.offset().top - 100,
                    },
                    1000
                );
        }
    });

    // ==============================
    // Bootstrap carousel
    // ==============================
    $(".carousel").carousel({
        interval: 5000,
        pause: "hover",
    });

    // ==============================
    // Hover effects
    // ==============================
    $(".product-card").hover(
        function () {
            $(this).find(".product-image img").css("transform", "scale(1.1)");
        },
        function () {
            $(this).find(".product-image img").css("transform", "scale(1)");
        }
    );

    $(".news-card").hover(
        function () {
            $(this).find(".news-image img").css("transform", "scale(1.1)");
        },
        function () {
            $(this).find(".news-image img").css("transform", "scale(1)");
        }
    );

    // ==============================
    // Loading animation
    // ==============================
    $(window).on("load", function () {
        $("body").addClass("loaded");
    });

    // Close mobile nav when clicking a link
    $(".nav-link").click(function () {
        if ($(window).width() < 768) {
            $("#mainNav").removeClass("show");
        }
    });

    // ==============================
    // Lazy loading for images
    // ==============================
    if ("IntersectionObserver" in window) {
        var imageObserver = new IntersectionObserver(function (
            entries,
            observer
        ) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var image = entry.target;
                    image.src = image.dataset.src;
                    image.classList.remove("lazy");
                    imageObserver.unobserve(image);
                }
            });
        });

        var images = document.querySelectorAll("img.lazy");
        images.forEach(function (img) {
            imageObserver.observe(img);
        });
    }

    // ==============================
    // Contact button animations
    // ==============================
    $(".contact-btn").each(function (index) {
        $(this).css("animation-delay", index * 0.1 + "s");
    });

    // ==============================
    // Prevent default on empty links
    // ==============================
    $('a[href="#"]').click(function (e) {
        e.preventDefault();
    });
});
