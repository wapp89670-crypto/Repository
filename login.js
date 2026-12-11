
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const message = document.getElementById("message");

// إظهار وإخفاء كلمة المرور
togglePassword.addEventListener("click", function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.textContent = "إخفاء";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "إظهار";
  }
});

// التحقق التجريبي من بيانات الدخول
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = passwordInput.value;

  message.textContent = "";

  if (!email || !password) {
    message.textContent = "من فضلك أدخل البريد الإلكتروني وكلمة المرور.";
    return;
  }

  message.textContent =
    "واجهة تسجيل الدخول جاهزة. سيتم ربط الحسابات بنظام الدخول الحقيقي لاحقاً.";
});

// استعادة كلمة المرور - مؤقتاً
document.getElementById("forgotPassword").addEventListener("click", function (event) {
  event.preventDefault();

    // الانتقال التلقائي للصفحة الرئيسية جوه الموقع
  window.location.href = "dashboard.html"; 


});
  const forgotLink = document.getElementById("forgotPassword");
  const resetModal = document.getElementById("resetModal");
  const closeModal = document.getElementById("closeModal");
  const stepEmail = document.getElementById("stepEmail");
  const stepNewPass = document.getElementById("stepNewPass");
  const modalMessage = document.getElementById("modalMessage");
  const modalDesc = document.getElementById("modalDesc");

  // فتح النافذة عند الضغط على نسيت كلمة المرور
  forgotLink.addEventListener("click", function (e) {
    e.preventDefault();
    resetModal.style.display = "flex";
    stepEmail.style.display = "block";
    stepNewPass.style.display = "none";
    modalMessage.textContent = "";
    modalDesc.textContent = "أدخل بريدك الإلكتروني للتحقق من حسابك.";
  });

  // إغلاق النافذة
  closeModal.addEventListener("click", () => {
    resetModal.style.display = "none";
  });

  // الخطوة 1: التحقق من البريد
  document.getElementById("verifyEmailBtn").addEventListener("click", () => {
    const emailInput = document.getElementById("resetEmail").value.trim();
    const savedUser = JSON.parse(localStorage.getItem("aspireUser"));

    if (!emailInput || !emailInput.includes("@")) {
      modalMessage.textContent = "من فضلك أدخل بريداً إلكترونياً صحيحاً.";
      modalMessage.style.color = "#ff6b6b";
      return;
    }

    // التحقق من تطابق البريد مع الحساب المسجل (لو موجود)
    if (savedUser && savedUser.email !== emailInput) {
      modalMessage.textContent = "هذا البريد الإلكتروني غير مسجل لدينا.";
      modalMessage.style.color = "#ff6b6b";
      return;
    }

    // الانتقال للخطوة الثانية
    modalMessage.textContent = "";
    stepEmail.style.display = "none";
    stepNewPass.style.display = "block";
    modalDesc.textContent = "تم التحقق! أنشئ كلمة المرور الجديدة.";
  });

  // الخطوة 2: حفظ كلمة المرور الجديدة والدخول
  document.getElementById("savePassBtn").addEventListener("click", () => {
    const newPass = document.getElementById("newPass").value;
    const confirmNewPass = document.getElementById("confirmNewPass").value;

    if (newPass.length < 8) {
      modalMessage.textContent = "كلمة المرور يجب أن تكون 8 أحرف أو أرقام على الأقل.";
      modalMessage.style.color = "#ff6b6b";
      return;
    }

    if (newPass !== confirmNewPass) {
      modalMessage.textContent = "كلمتا المرور غير متطابقتين.";
      modalMessage.style.color = "#ff6b6b";
      return;
    }

    // حفظ الباسورد الجديد في البيانات المؤقتة
    let savedUser = JSON.parse(localStorage.getItem("aspireUser")) || {};
    savedUser.password = newPass;
    localStorage.setItem("aspireUser", JSON.stringify(savedUser));

    modalMessage.textContent = "تم تحديث كلمة المرور بنجاح! جاري الدخول...";
    modalMessage.style.color = "#51cf66";

    setTimeout(() => {
      window.location.href = "dashboard.html"; // غيريها لاسم صفحتك الرئيسية
    }, 1000);
  });

