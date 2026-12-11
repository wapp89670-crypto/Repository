 document.addEventListener("DOMContentLoaded", function () {
  // 1. تحميل بيانات الطالب الحقيقية وعرضها مكان "نور"
  const savedUser = JSON.parse(localStorage.getItem("aspireUser")) || {};
  const firstName = savedUser.fullName ? savedUser.fullName.split(" ")[0] : "نور";
  const role = savedUser.faculty || "طالبة · عضو جديد";
  const letter = firstName.charAt(0).toUpperCase();

  const sideName = document.querySelector(".profile-mini strong");
  const sideRole = document.querySelector(".profile-mini small");
  if (sideName) sideName.textContent = "مرحباً، " + firstName;
  if (sideRole) sideRole.textContent = role;

  document.querySelectorAll(".avatar, .top-avatar").forEach(el => {
    if (el.textContent.trim() === "N") el.textContent = letter;
  });

  // 2. القائمة الجانبية وتأكيد تسجيل الخروج
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => sidebar.classList.toggle("open"));
  }

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => { if (sidebar) sidebar.classList.remove("open"); });
  });

  const logoutBtn = document.querySelector(".logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
      e.preventDefault();
      if (confirm("هل أنت متأكد من رغبتك في تسجيل الخروج؟")) {
        localStorage.removeItem("aspireUser");
        window.location.href = "index.html";
      }
    });
  }

  // 3. تفعيل أزرار الإشعارات والرسائل العلوية
  const topbar = document.querySelector(".topbar");
  if (topbar) {
    topbar.style.position = "relative";
    const panel = document.createElement("div");
    panel.style.cssText = "display:none; position:absolute; top:65px; left:20px; width:260px; background:#141824; color:#fff; border:1px solid #333; border-radius:12px; padding:14px; z-index:1000; text-align:right; font-family:'Cairo',sans-serif;";
    topbar.appendChild(panel);

    document.querySelectorAll(".top-actions .icon-btn").forEach(btn => {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const title = this.getAttribute("title");
        panel.style.display = "block";
        panel.innerHTML = (title === "الإشعارات")
          ? "<h4>🔔 الإشعارات</h4><p style='font-size:13px'>✦ تم اقتراح زملاء جدد من نفس كليتك!</p>"
          : "<h4>✉ الرسائل</h4><p style='font-size:13px'><b>أحمد محمد:</b> أهلاً! حابب نتعاون في مشروع التخرج.</p>";
      });
    });
    document.addEventListener("click", () => panel.style.display = "none");
  }
  // 4. تعريف عناصر البحث والفلاتر وتفعيلها
  const searchInput = document.getElementById("globalSearch");
  const universityFilter = document.getElementById("universityFilter");
  const collegeFilter = document.getElementById("collegeFilter");
  const yearFilter = document.getElementById("yearFilter");
  const sortStudents = document.getElementById("sortStudents");
  const studentsGrid = document.getElementById("studentsGrid");
  const emptyState = document.getElementById("emptyState");

  function filterStudents() {
    if (!studentsGrid) return;
    const search = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const university = universityFilter ? universityFilter.value : "all";
    const college = collegeFilter ? collegeFilter.value : "all";
    const year = yearFilter ? yearFilter.value : "all";

    const cards = studentsGrid.querySelectorAll(".student-card");
    let visible = 0;

    cards.forEach(card => {
      const name = (card.dataset.name || "").toLowerCase();
      const text = card.textContent.toLowerCase();

      const matchesSearch = name.includes(search) || text.includes(search);
      const matchesUniversity = university === "all" || card.dataset.university === university;
      const matchesCollege = college === "all" || card.dataset.college === college;
      const matchesYear = year === "all" || card.dataset.year === year;

      const show = matchesSearch && matchesUniversity && matchesCollege && matchesYear;
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });

    if (emptyState) emptyState.classList.toggle("show", visible === 0);
  }

  if (searchInput) searchInput.addEventListener("input", filterStudents);
  if (universityFilter) universityFilter.addEventListener("change", filterStudents);
  if (collegeFilter) collegeFilter.addEventListener("change", filterStudents);
  if (yearFilter) yearFilter.addEventListener("change", filterStudents);

  // 5. إعادة ضبط الفلاتر
  const resetBtn = document.getElementById("resetFilters");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (universityFilter) universityFilter.value = "all";
      if (collegeFilter) collegeFilter.value = "all";
      if (yearFilter) yearFilter.value = "all";
      if (sortStudents) sortStudents.value = "suggested";
      filterStudents();
    });
  }

  // 6. الانتقال إلى الطلاب والمتابعة والترتيب
  const exploreBtn = document.getElementById("exploreStudents");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      const area = document.getElementById("studentsArea");
      if (area) area.scrollIntoView({ behavior: "smooth" });
    });
  }

  document.querySelectorAll(".connect-btn").forEach(button => {
    button.addEventListener("click", () => {
      const following = button.classList.toggle("following");
      button.textContent = following ? "✓ تتابعه" : "＋ متابعة";
    });
  });

  if (sortStudents && studentsGrid) {
    sortStudents.addEventListener("change", () => {
      const cards = Array.from(studentsGrid.querySelectorAll(".student-card"));
      if (sortStudents.value === "name") {
        cards.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name, "ar"));
      }
      cards.forEach(card => studentsGrid.appendChild(card));
      filterStudents();
    });
  }

  // 7. تفعيل روابط "اكتشف مجالات جديدة" اللي تحت
  document.querySelectorAll("a").forEach(link => {
    const t = link.textContent.trim();
    if (t.includes("اكتشف المجموعات")) link.href = "groups.html";
    if (t.includes("اذهب إلى المكتبة")) link.href = "library.html";
    if (t.includes("ادخل المجتمع")) link.href = "community.html";
  });
});
