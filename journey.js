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

  // 3. تفعيل أزرار الإشعارات والرسائل العلوية والبحث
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
          ? "<h4>🔔 الإشعارات</h4><p style='font-size:13px'>✦ واصل التقدم! اقتربت من تحقيق هدفك الأسبوعي.</p>"
          : "<h4>✉ الرسائل</h4><p style='font-size:13px'><b>فريق Aspire:</b> استمر في تحقيق إنجازاتك!</p>";
      });
    });
    document.addEventListener("click", () => panel.style.display = "none");
  }

  const searchInput = document.querySelector(".search-box input");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const q = this.value.trim().toLowerCase();
      document.querySelectorAll(".goal-card").forEach(card => {
        card.style.display = card.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }
  // 4. نافذة إضافة هدف جديد
  const modal = document.getElementById("goalModal");
  const openButtons = [
    document.getElementById("addGoalTop"),
    document.getElementById("addGoalButton"),
    document.getElementById("addGoalBottom")
  ];
  const closeModal = document.getElementById("closeModal");
  const saveGoal = document.getElementById("saveGoal");
  const goalName = document.getElementById("goalName");
  const goalCategory = document.getElementById("goalCategory");
  const goalsContainer = document.getElementById("goalsContainer");

  openButtons.forEach(button => {
    if (button && modal) {
      button.addEventListener("click", () => {
        modal.classList.add("show");
        if (goalName) goalName.focus();
      });
    }
  });

  if (closeModal && modal) {
    closeModal.addEventListener("click", () => modal.classList.remove("show"));
  }

  if (modal) {
    modal.addEventListener("click", event => {
      if (event.target === modal) modal.classList.remove("show");
    });
  }

  // إضافة هدف جديد وحفظه
  if (saveGoal && goalsContainer) {
    saveGoal.addEventListener("click", () => {
      const name = goalName.value.trim();
      if (name === "") {
        alert("من فضلك اكتبي اسم الهدف أولًا.");
        return;
      }

      const card = document.createElement("article");
      card.className = "goal-card";
      card.innerHTML = `
        <div class="goal-top">
          <span class="goal-category">${goalCategory ? goalCategory.value : "هدف شخصي"}</span>
          <button type="button" class="delete-goal-btn" title="حذف الهدف" style="background:none; border:none; color:#e03131; cursor:pointer; font-size:15px;">🗑</button>
        </div>
        <h3>${name}</h3>
        <p>هدف جديد أضفته إلى رحلتك. ابدأ العمل عليه خطوة بخطوة.</p>
        <div class="goal-progress-label">
          <span>التقدم</span>
          <strong>0%</strong>
        </div>
        <div class="mini-track"><div style="width:0%"></div></div>
        <div class="goal-footer">
          <span>هدف قيد التنفيذ</span>
          <button class="complete-goal">تم الإنجاز ✓</button>
        </div>
      `;

      goalsContainer.prepend(card);
      goalName.value = "";
      modal.classList.remove("show");
      updateGoalCounts();
    });
  }

  // 5. إكمال الهدف أو حذفه وتحديث العدادات
  if (goalsContainer) {
    goalsContainer.addEventListener("click", event => {
      // حذف الهدف
      if (event.target.classList.contains("delete-goal-btn")) {
        if (confirm("هل تريد حذف هذا الهدف؟")) {
          event.target.closest(".goal-card").remove();
          updateGoalCounts();
        }
        return;
      }

      // إكمال الهدف
      if (event.target.classList.contains("complete-goal")) {
        const card = event.target.closest(".goal-card");
        if (!card || card.classList.contains("completed")) return;

        card.classList.add("completed");
        const labelStrong = card.querySelector(".goal-progress-label strong");
        const trackDiv = card.querySelector(".mini-track div");
        const footerSpan = card.querySelector(".goal-footer span");

        if (labelStrong) labelStrong.textContent = "100%";
        if (trackDiv) trackDiv.style.width = "100%";
        if (footerSpan) footerSpan.textContent = "تم تحقيق الهدف";

        event.target.textContent = "✓ مكتمل";
        event.target.disabled = true;
        updateGoalCounts();
      }
    });
  }

  function updateGoalCounts() {
    const allCards = document.querySelectorAll(".goal-card");
    const completed = document.querySelectorAll(".goal-card.completed");
    const activeCount = allCards.length - completed.length;

    const activeEl = document.getElementById("activeGoals");
    const completedEl = document.getElementById("completedGoals");

    if (activeEl) activeEl.textContent = String(activeCount).padStart(2, "0");
    if (completedEl) completedEl.textContent = String(12 + completed.length).padStart(2, "0");
  }

  updateGoalCounts();
});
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
