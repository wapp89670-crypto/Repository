
const toast = document.getElementById("toast");
let toastTimer;

const settingIds = [
  "fullName", "displayName", "university", "college",
  "studyYear", "email", "bio",
  "profileVisible", "showEducation", "allowMessages",
  "showOnline", "allowFollow",
  "socialAlerts", "studyAlerts", "messageAlerts",
  "systemAlerts", "language"
];

const defaultSettings = {
  fullName: "نورهان نادر عباس",
  displayName: "نورهان",
  university: "",
  college: "",
  studyYear: "الفرقة الثانية",
  email: "",
  bio: "",
  profileVisible: true,
  showEducation: true,
  allowMessages: true,
  showOnline: true,
  allowFollow: true,
  socialAlerts: true,
  studyAlerts: true,
  messageAlerts: true,
  systemAlerts: false,
  language: "ar",
  theme: "light"
};

let savedSnapshot = {};

/* التنبيهات */
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/* قراءة القيم من الصفحة */
function getCurrentSettings() {
  const settings = {};

  settingIds.forEach(id => {
    const element = document.getElementById(id);

    if (element.type === "checkbox") {
      settings[id] = element.checked;
    } else {
      settings[id] = element.value;
    }
  });

  const selectedTheme = document.querySelector(
    'input[name="theme"]:checked'
  );

  settings.theme = selectedTheme
    ? selectedTheme.value
    : "light";

  return settings;
}

/* تطبيق الإعدادات على الصفحة */
function applySettings(settings) {
  settingIds.forEach(id => {
    const element = document.getElementById(id);

    if (!element || settings[id] === undefined) return;

    if (element.type === "checkbox") {
      element.checked = settings[id];
    } else {
      element.value = settings[id];
    }
  });

  const themeRadio = document.querySelector(
    `input[name="theme"][value="${settings.theme || "light"}"]`
  );

  if (themeRadio) {
    themeRadio.checked = true;
  }

  applyTheme(settings.theme || "light");
}

/* تشغيل المظهر */
function applyTheme(theme) {
  document.body.classList.toggle(
    "dark-mode",
    theme === "dark"
  );
}

/* تحميل الإعدادات المحفوظة */
function loadSettings() {
  let settings = { ...defaultSettings };

  try {
    const stored = localStorage.getItem("aspireSettings");

    if (stored) {
      settings = {
        ...defaultSettings,
        ...JSON.parse(stored)
      };
    }
  } catch (error) {
    console.log("تعذر قراءة الإعدادات المحفوظة.");
  }

  applySettings(settings);
  savedSnapshot = getCurrentSettings();
}

/* حفظ الإعدادات */
document.getElementById("saveBtn").addEventListener("click", () => {
  const settings = getCurrentSettings();

  if (!settings.fullName.trim()) {
    showToast("من فضلك اكتبي الاسم الكامل.");
    document.getElementById("fullName").focus();
    return;
  }

  try {
    localStorage.setItem(
      "aspireSettings",
      JSON.stringify(settings)
    );

    savedSnapshot = settings;
    showToast("تم حفظ إعداداتك بنجاح.");
    document.getElementById("saveStatus").textContent =
      "تم حفظ التغييرات بنجاح.";
  } catch (error) {
    showToast("تعذر الحفظ على هذا الجهاز.");
  }
});

/* إلغاء التعديلات غير المحفوظة */
document.getElementById("cancelBtn").addEventListener("click", () => {
  applySettings(savedSnapshot);
  showToast("تم إلغاء التعديلات غير المحفوظة.");
});

/* التنقل بين أقسام الإعدادات */
const navigationButtons = document.querySelectorAll(".setting-nav");
const sections = document.querySelectorAll(".settings-section");

navigationButtons.forEach(button => {
  button.addEventListener("click", () => {
    const sectionId = button.dataset.section;

    navigationButtons.forEach(item => {
      item.classList.remove("active");
    });

    sections.forEach(section => {
      section.classList.remove("active");
    });

    button.classList.add("active");

    const targetSection = document.getElementById(sectionId);

    if (targetSection) {
      targetSection.classList.add("active");
    }
  });
});

/* تغيير المظهر */
document.querySelectorAll('input[name="theme"]').forEach(radio => {
  radio.addEventListener("change", () => {
    applyTheme(radio.value);
    showToast(
      radio.value === "dark"
        ? "تم اختيار المظهر الداكن."
        : "تم اختيار المظهر الفاتح."
    );
  });
});

/* معاينة الصورة الشخصية */
document.getElementById("profileImage").addEventListener("change", event => {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    showToast("اختاري ملف صورة صالح.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    const preview = document.getElementById("imagePreview");
    const avatar = document.querySelector(".profile-avatar");

    preview.src = reader.result;
    preview.hidden = false;

    avatar.style.backgroundImage = `url("${reader.result}")`;
    avatar.textContent = "";

    showToast("تم عرض معاينة الصورة.");
  };

  reader.readAsDataURL(file);
});

/* تجربة تغيير كلمة المرور */
document.getElementById("changePasswordBtn").addEventListener("click", () => {
  const current = document.getElementById("currentPassword").value;
  const newPass = document.getElementById("newPassword").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (!current || !newPass || !confirm) {
    showToast("من فضلك املئي جميع حقول كلمة المرور.");
    return;
  }

  if (newPass.length < 8) {
    showToast("كلمة المرور الجديدة يجب أن تكون 8 أحرف على الأقل.");
    return;
  }

  if (newPass !== confirm) {
    showToast("كلمتا المرور الجديدتان غير متطابقتين.");
    return;
  }

  showToast("تم التحقق من البيانات التجريبية فقط. لم تتغير كلمة مرور حقيقية.");

  document.getElementById("currentPassword").value = "";
  document.getElementById("newPassword").value = "";
  document.getElementById("confirmPassword").value = "";
});

/* إعادة ضبط الإعدادات */
document.getElementById("resetSettingsBtn").addEventListener("click", () => {
  const confirmed = confirm(
    "هل تريدين إعادة جميع الإعدادات إلى الوضع الافتراضي؟"
  );

  if (!confirmed) return;

  applySettings(defaultSettings);

  try {
    localStorage.removeItem("aspireSettings");
  } catch (error) {
    showToast("تعذر إعادة ضبط الإعدادات.");
    return;
  }

  savedSnapshot = getCurrentSettings();
  showToast("تمت إعادة ضبط الإعدادات.");
});

/* تسجيل الخروج التجريبي */
document.getElementById("logoutBtn").addEventListener("click", () => {
  const confirmed = confirm(
    "هل تريدين الخروج من هذه النسخة التجريبية؟"
  );

  if (confirmed) {
    showToast("هذا الزر تجريبي؛ لم يتم تسجيل الخروج من حساب حقيقي.");
  }
});

/* القائمة الجانبية للموبايل */
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

document.getElementById("menuButton").addEventListener("click", () => {
  sidebar.classList.add("open");
  overlay.classList.add("show");
});

function closeSidebar() {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("closeSidebar").addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

/* تشغيل الصفحة */
loadSettings();
document.addEventListener("DOMContentLoaded", function () {
  const savedUser = JSON.parse(localStorage.getItem("aspireUser")) || {};
  if (savedUser.fullName) {
    const firstName = savedUser.fullName.split(" ")[0];
    const role = savedUser.faculty || "طالب · عضو نشط";
    const letter = firstName.charAt(0).toUpperCase();

    // 1. تبديل أي كلمة "نور" في القائمة الجانبية أو الترحيب
    document.querySelectorAll(".sidebar strong, .sidebar span, .welcome-card h1").forEach(el => {
      if (el.textContent.includes("نورهان نادر")) {
        el.textContent = el.textContent.replace("نورهان نادر", firstName);
      }
    });

    // 2. تبديل التخصص مكان "طالبة · عضو جديد"
    document.querySelectorAll(".sidebar small").forEach(el => {
      if (el.textContent.includes("عضو جديد")) el.textContent = role;
    });

    // 3. تبديل حرف N في كل الدوائر
    document.querySelectorAll(".avatar, .top-avatar, [class*='avatar']").forEach(el => {
      if (el.textContent.trim() === "N") el.textContent = letter;
    });
  }
});
window.addEventListener("load", function () {
  const savedUser = JSON.parse(localStorage.getItem("aspireUser")) || {};
  if (savedUser.fullName) {
    const firstName = savedUser.fullName.split(" ")[0];
    const fullName = savedUser.fullName;
    const role = savedUser.faculty || "طالبة · عضو نشط";
    const letter = firstName.charAt(0).toUpperCase();

    // تبديل أي ظهور للاسم القديم أو "نور" بالاسم الجديد
    document.querySelectorAll(".sidebar strong, .sidebar span, .profile-info strong, h1, h2").forEach(el => {
      if (el.textContent.includes("نورهان") || el.textContent.includes("نور")) {
        el.textContent = el.textContent.replace("نورهان نادر", fullName).replace("نورهان", firstName).replace("نور", firstName);
      }
    });

    // تبديل التخصص وحرف الصورة الرمزية
    document.querySelectorAll(".sidebar small").forEach(el => {
      if (el.textContent.includes("عضو") || el.textContent.includes("طالبة")) el.textContent = role;
    });

    document.querySelectorAll(".avatar, .top-avatar, [class*='avatar']").forEach(el => {
      if (el.textContent.trim().length === 1) el.textContent = letter;
    });
  }
});
