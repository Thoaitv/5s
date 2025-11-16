// Contact Form Handler
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    // Form Validation
    function validateForm(formData) {
        const name = formData.get("name").trim();
        const email = formData.get("email").trim();
        const subject = formData.get("subject").trim();
        const message = formData.get("message").trim();

        if (!name || name.length < 2) {
            return {
                valid: false,
                message: "Vui lòng nhập họ tên hợp lệ (ít nhất 2 ký tự)",
            };
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            return { valid: false, message: "Vui lòng nhập email hợp lệ" };
        }

        if (!subject || subject.length < 3) {
            return {
                valid: false,
                message: "Vui lòng nhập chủ đề (ít nhất 3 ký tự)",
            };
        }

        if (!message || message.length < 10) {
            return {
                valid: false,
                message: "Vui lòng nhập nội dung (ít nhất 10 ký tự)",
            };
        }

        return { valid: true };
    }

    // Show Message
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;

        // Auto hide after 5 seconds
        setTimeout(() => {
            formMessage.className = "form-message";
        }, 5000);

        // Scroll to message
        formMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    // Handle Form Submit
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const formData = new FormData(form);
        const validation = validateForm(formData);

        if (!validation.valid) {
            showMessage(validation.message, "error");
            return;
        }

        // Get form values
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            subject: formData.get("subject"),
            message: formData.get("message"),
        };

        // Disable submit button
        const submitBtn = form.querySelector(".submit-btn");
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = "<span>Đang gửi...</span>";

        // Simulate API call (replace with your actual API endpoint)
        setTimeout(() => {
            // Success simulation
            console.log("Form Data:", data);

            showMessage(
                "✓ Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.",
                "success"
            );

            // Reset form
            form.reset();

            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;

            // In production, replace with actual API call:
            /*
            fetch('your-api-endpoint.com/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(result => {
                showMessage('✓ Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.', 'success');
                form.reset();
            })
            .catch(error => {
                showMessage('✗ Có lỗi xảy ra. Vui lòng thử lại sau.', 'error');
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            });
            */
        }, 1500);
    });

    // Real-time input validation feedback
    const inputs = form.querySelectorAll("input, textarea");
    inputs.forEach((input) => {
        input.addEventListener("blur", function () {
            if (this.hasAttribute("required") && !this.value.trim()) {
                this.style.borderColor = "#ef4444";
            } else {
                this.style.borderColor = "";
            }
        });

        input.addEventListener("input", function () {
            if (this.style.borderColor === "rgb(239, 68, 68)") {
                this.style.borderColor = "";
            }
        });
    });

    // Smooth scroll for info items on mobile
    const infoItems = document.querySelectorAll(".info-item");
    infoItems.forEach((item) => {
        item.addEventListener("click", function () {
            // Add ripple effect or additional interaction if needed
            this.style.transform = "scale(0.98)";
            setTimeout(() => {
                this.style.transform = "";
            }, 150);
        });
    });

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        ".info-item, .contact-form-wrapper, .map-container"
    );
    animatedElements.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(el);
    });

    // Phone number formatting
    const phoneInput = document.getElementById("phone");
    if (phoneInput) {
        phoneInput.addEventListener("input", function (e) {
            let value = e.target.value.replace(/\D/g, "");
            if (value.length > 10) {
                value = value.slice(0, 10);
            }
            e.target.value = value;
        });
    }

    // Social media links tracking (optional)
    const socialLinks = document.querySelectorAll(".social-link");
    socialLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            const platform = this.getAttribute("aria-label");
            console.log(`Social media clicked: ${platform}`);
            // Add analytics tracking here if needed
        });
    });

    // Add loading animation for map
    const mapIframe = document.querySelector(".map-container iframe");
    if (mapIframe) {
        mapIframe.addEventListener("load", function () {
            this.style.opacity = "1";
        });
        mapIframe.style.opacity = "0";
        mapIframe.style.transition = "opacity 0.5s ease";
    }
});

// Utility function to check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <=
            (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <=
            (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add entrance animations on page load
window.addEventListener("load", function () {
    const heroTitle = document.querySelector(".hero-title");
    const heroSubtitle = document.querySelector(".hero-subtitle");

    if (heroTitle) {
        heroTitle.style.opacity = "0";
        setTimeout(() => {
            heroTitle.style.transition =
                "opacity 0.8s ease, transform 0.8s ease";
            heroTitle.style.opacity = "1";
        }, 100);
    }

    if (heroSubtitle) {
        heroSubtitle.style.opacity = "0";
        setTimeout(() => {
            heroSubtitle.style.transition =
                "opacity 0.8s ease, transform 0.8s ease";
            heroSubtitle.style.opacity = "1";
        }, 300);
    }
});
