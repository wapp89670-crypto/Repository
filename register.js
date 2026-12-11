
const form = document.getElementById("registerForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const message = document.getElementById("message");

// إظهار وإخفاء كلمة المرور
document.querySelectorAll(".show-password").forEach(button => {
  button.addEventListener("click", function () {
    const target = document.getElementById(this.dataset.target);

    if (target.type === "password") {
      target.type = "text";
      this.textContent = "إخفاء";
    } else {
      target.type = "password";
      this.textContent = "إظهار";
    }
  });
});

// التحقق من بيانات التسجيل
form.addEventListener("submit", function (event) {
  event.preventDefault();

  message.textContent = "";

  if (password.value.length < 8) {
    message.textContent = "كلمة المرور يجب أن تكون 8 أحرف أو أرقام على الأقل.";
    return;
  }

  if (password.value !== confirmPassword.value) {
    message.textContent = "كلمتا المرور غير متطابقتين.";
    return;
  }

  if (!document.getElementById("agree").checked) {
    message.textContent = "يجب الموافقة على الشروط أولاً.";
    return;
  }

    // حفظ بيانات الطالب مؤقتاً عشان نستخدمها جوه الموقع
  const userData = {
    fullName: document.getElementById("fullName").value,
    email: document.getElementById("email").value,
    university: document.getElementById("university").value,
    faculty: document.getElementById("faculty").value,
    year: document.getElementById("year").value
  };
  localStorage.setItem("aspireUser", JSON.stringify(userData));

  // الانتقال التلقائي لصفحة تسجيل الدخول
  window.location.href = "dashboard.html";
});
