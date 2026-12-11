  const savedUser = JSON.parse(localStorage.getItem("aspireUser")) || {};
  const firstName = savedUser.fullName ? savedUser.fullName.split(" ")[0] : "نور";
  const role = savedUser.faculty || "طالبة · عضو جديد";
  const letter = firstName.charAt(0).toUpperCase();

  // تبديل أي اسم "نور" وأي وصف افتراضي في القائمة الجانبية والصفحة
  document.querySelectorAll(".profile-mini *, .welcome-card h1").forEach(el => {
    if (el.children.length === 0) {
      if (el.textContent.includes("نور")) el.textContent = el.textContent.replace("نور", firstName);
      if (el.textContent.includes("طالبة · عضو جديد")) el.textContent = role;
    }
  });

  // تبديل حرف N في كل الدوائر
  document.querySelectorAll(".avatar, .top-avatar").forEach(el => {
    if (el.textContent.trim() === "N") el.textContent = letter;
  });

const editBtn = document.getElementById("editBtn");
const editModal = document.getElementById("editModal");
const closeModal = document.getElementById("closeModal");
const profileForm = document.getElementById("profileForm");

const fields = [
  "inputName",
  "inputBio",
  "inputUniversity",
  "inputCollege",
  "inputYear",
  "inputAbout",
  "inputSkills"
];

const defaultProfile = {
  name: "نور",
  bio: "طالبة طموحة · أسعى للتعلم وصناعة مستقبلي.",
  university: "اسم الجامعة أو المعهد",
  college: "نظم معلومات إدارية",
  year: "الفرقة الثانية",
  about: "أؤمن أن التعلم المستمر هو الطريق لبناء مستقبل أفضل. أحب اكتساب المهارات الجديدة، وتبادل المعرفة، والعمل على تطوير نفسي.",
  skills: ["HTML", "Python", "Excel", "إدارة الأعمال", "التعلم المستمر"]
};

let profile = defaultProfile;

try {
  const saved = localStorage.getItem("aspireProfile");
  if (saved) {
    profile = { ...defaultProfile, ...JSON.parse(saved) };
  }
} catch (error) {
  console.log("تعذر تحميل بيانات الملف الشخصي");
}

function showProfile() {
  document.getElementById("profileName").textContent = profile.name;
  document.getElementById("sideName").textContent = "مرحبًا، " + profile.name;
  document.getElementById("profileBio").textContent = profile.bio;
  document.getElementById("profileCollege").textContent = profile.college;
  document.getElementById("profileUniversity").textContent = profile.university;

  document.getElementById("aboutText").textContent = profile.about;

  document.getElementById("educationUniversity").textContent = profile.university;
  document.getElementById("educationCollege").textContent = profile.college;
  document.getElementById("educationYear").textContent = profile.year;

  const initial = profile.name.trim().charAt(0) || "N";
  document.getElementById("profileAvatar").textContent = initial;

  const skillsList = document.getElementById("skillsList");
  skillsList.innerHTML = "";

  profile.skills.forEach(skill => {
    const tag = document.createElement("span");
    tag.textContent = skill;
    skillsList.appendChild(tag);
  });
}

function openEditor() {
  document.getElementById("inputName").value = profile.name;
  document.getElementById("inputBio").value = profile.bio;
  document.getElementById("inputUniversity").value = profile.university;
  document.getElementById("inputCollege").value = profile.college;
  document.getElementById("inputYear").value = profile.year;
  document.getElementById("inputAbout").value = profile.about;
  document.getElementById("inputSkills").value = profile.skills.join("، ");

  editModal.classList.add("show");
}

editBtn.addEventListener("click", openEditor);

closeModal.addEventListener("click", () => {
  editModal.classList.remove("show");
});

editModal.addEventListener("click", (event) => {
  if (event.target === editModal) {
    editModal.classList.remove("show");
  }
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();

  profile.name = document.getElementById("inputName").value.trim();
  profile.bio = document.getElementById("inputBio").value.trim();
  profile.university = document.getElementById("inputUniversity").value.trim();
  profile.college = document.getElementById("inputCollege").value.trim();
  profile.year = document.getElementById("inputYear").value.trim();
  profile.about = document.getElementById("inputAbout").value.trim();

  profile.skills = document.getElementById("inputSkills").value
    .split(/[,،]/)
    .map(skill => skill.trim())
    .filter(skill => skill.length > 0);

  try {
    localStorage.setItem("aspireProfile", JSON.stringify(profile));
  } catch (error) {
    alert("تعذر حفظ التعديلات على هذا الجهاز.");
    return;
  }

  showProfile();
  editModal.classList.remove("show");
  alert("تم تحديث بيانات ملفك الشخصي بنجاح!");
});

// التبديل بين تبويبات الملف الشخصي
const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active"));
    tabContents.forEach(content => content.classList.remove("active"));

    tab.classList.add("active");

    const target = document.getElementById(tab.dataset.tab);
    if (target) {
      target.classList.add("active");
    }
  });
});

showProfile();
document.addEventListener("DOMContentLoaded", function () {
  const savedUser = JSON.parse(localStorage.getItem("aspireUser")) || {};
  if (savedUser.fullName) {
    const firstName = savedUser.fullName.split(" ")[0];
    const role = savedUser.faculty || "طالب · عضو نشط";
    const letter = firstName.charAt(0).toUpperCase();

    // 1. تبديل أي كلمة "نور" في القائمة الجانبية أو الترحيب
    document.querySelectorAll(".sidebar strong, .sidebar span, .welcome-card h1").forEach(el => {
      if (el.textContent.includes("نور")) {
        el.textContent = el.textContent.replace("نور", firstName);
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
