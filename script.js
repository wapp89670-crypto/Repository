
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const startButton = document.getElementById("startButton");

// تغيير الوضع الفاتح والداكن

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark ? "☀" : "◐";

    localStorage.setItem("aspireTheme", isDark ? "dark" : "light");
});

// استعادة الوضع المحفوظ

const savedTheme = localStorage.getItem("aspireTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀";
}

// فتح وإغلاق قائمة الموبايل

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("show");

    menuToggle.textContent =
        navbar.classList.contains("show") ? "✕" : "☰";
});

// إغلاق القائمة عند اختيار رابط

document.querySelectorAll(".navbar a").forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});

// زر بداية الرحلة

startButton.addEventListener("click", function () {
    alert("مرحبًا بك في ASPIRE NATION! قريبًا تبدأ رحلتك معنا.");
});

// تحديث الرابط النشط في القائمة

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});
