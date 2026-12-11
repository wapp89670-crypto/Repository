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
          ? "<h4>🔔 الإشعارات</h4><p style='font-size:13px'>✦ تم اقتراح مجموعات جديدة تناسب تخصصك!</p>"
          : "<h4>✉ الرسائل</h4><p style='font-size:13px'><b>مجتمع البرمجة:</b> أهلاً بك معنا في المجموعة!</p>";
      });
    });
    document.addEventListener("click", () => panel.style.display = "none");
  }
  // 4. البحث والتصنيف والترتيب
  const searchInput = document.getElementById("globalSearch");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const groupsGrid = document.getElementById("groupsGrid");
  const emptyState = document.getElementById("emptyState");
  const sortGroups = document.getElementById("sortGroups");
  const createModal = document.getElementById("createModal");
  const joinModal = document.getElementById("joinModal");

  let selectedFilter = "all";
  let searchValue = "";
  let currentGroupButton = null;

  function filterGroups() {
    if (!groupsGrid) return;
    const cards = groupsGrid.querySelectorAll(".group-card");
    let visible = 0;

    cards.forEach(card => {
      const category = card.dataset.category;
      const name = (card.dataset.name || "").toLowerCase();
      const descEl = card.querySelector("p");
      const description = descEl ? descEl.textContent.toLowerCase() : "";

      const matchesCategory = selectedFilter === "all" || category === selectedFilter;
      const matchesSearch = name.includes(searchValue) || description.includes(searchValue);

      if (matchesCategory && matchesSearch) {
        card.style.display = "";
        visible++;
      } else {
        card.style.display = "none";
      }
    });

    if (emptyState) emptyState.classList.toggle("show", visible === 0);
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      selectedFilter = button.dataset.filter;
      filterGroups();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchValue = searchInput.value.trim().toLowerCase();
      filterGroups();
    });
  }

  const exploreBtn = document.getElementById("exploreGroups");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      const area = document.getElementById("groupsArea");
      if (area) area.scrollIntoView({ behavior: "smooth" });
    });
  }

  // 5. إنشاء مجموعة جديدة
  function openCreateModal() {
    if (createModal) createModal.classList.add("show");
  }

  const openCreateTop = document.getElementById("openCreate");
  const openCreateBottom = document.getElementById("openCreateBottom");
  const closeCreate = document.getElementById("closeCreate");

  if (openCreateTop) openCreateTop.addEventListener("click", openCreateModal);
  if (openCreateBottom) openCreateBottom.addEventListener("click", openCreateModal);
  if (closeCreate) closeCreate.addEventListener("click", () => createModal.classList.remove("show"));

  const createForm = document.getElementById("createForm");
  if (createForm && groupsGrid) {
    createForm.addEventListener("submit", event => {
      event.preventDefault();

      const name = document.getElementById("groupName").value.trim();
      const catSelect = document.getElementById("groupCategory");
      const category = catSelect.value;
      const categoryLabel = catSelect.options[catSelect.selectedIndex].text;
      const description = document.getElementById("groupDescription").value.trim();

      if (!name || !category || !description) {
        alert("من فضلك أكمل بيانات المجموعة.");
        return;
      }

      const card = document.createElement("article");
      card.className = "group-card";
      card.dataset.category = category;
      card.dataset.name = name;
      card.dataset.members = "1";
      card.dataset.popular = "10";

      card.innerHTML = `
        <div class="group-card-top">
          <div class="group-symbol general">✦</div>
          <span class="group-status">نشطة الآن</span>
        </div>
        <span class="group-category">${categoryLabel}</span>
        <h3>${name}</h3>
        <p>${description}</p>
        <div class="group-tags"><span>#طلاب</span><span>#تعاون</span></div>
        <div class="group-meta">
          <span>♙ <b class="m-count">1</b> طالب</span>
          <span>✦ مؤسس المجموعة: ${firstName}</span>
        </div>
        <button class="join-btn joined" data-group="${name}">✓ تم الانضمام (دخول)</button>
      `;

      const joinButton = card.querySelector(".join-btn");
      joinButton.addEventListener("click", () => openJoinModal(joinButton));

      groupsGrid.prepend(card);
      createForm.reset();
      createModal.classList.remove("show");

      selectedFilter = "all";
      searchValue = "";
      if (searchInput) searchInput.value = "";
      filterButtons.forEach(b => b.classList.toggle("active", b.dataset.filter === "all"));
      filterGroups();
    });
  }

  // 6. الانضمام للمجموعات وتحديث عدد الأعضاء
  function openJoinModal(button) {
    const groupName = button.dataset.group;
    if (button.classList.contains("joined")) {
      alert(`أهلاً بك في مساحة نقاش "${groupName}"! يمكنك الآن مشاركة الملفات والرسائل مع أعضاء المجموعة.`);
      return;
    }

    currentGroupButton = button;
    const jTitle = document.getElementById("joinTitle");
    const jMsg = document.getElementById("joinMessage");
    if (jTitle) jTitle.textContent = groupName;
    if (jMsg) jMsg.textContent = "هل تريد الانضمام إلى مجموعة " + groupName + "؟";
    if (joinModal) joinModal.classList.add("show");
  }

  document.querySelectorAll(".join-btn").forEach(button => {
    button.addEventListener("click", () => openJoinModal(button));
  });

  const closeJoin = document.getElementById("closeJoin");
  const confirmJoin = document.getElementById("confirmJoin");

  if (closeJoin) closeJoin.addEventListener("click", () => joinModal.classList.remove("show"));

  if (confirmJoin) {
    confirmJoin.addEventListener("click", () => {
      if (!currentGroupButton) return;

      currentGroupButton.textContent = "✓ تم الانضمام (دخول)";
      currentGroupButton.classList.add("joined");

      // زيادة عدد الطلاب في الكارت تلقائياً
      const card = currentGroupButton.closest(".group-card");
      if (card) {
        let currentMembers = Number(card.dataset.members || 0) + 1;
        card.dataset.members = String(currentMembers);
        const metaSpan = card.querySelector(".group-meta span");
        if (metaSpan) metaSpan.textContent = `♙ ${currentMembers} طالب`;
      }

      if (joinModal) joinModal.classList.remove("show");
    });
  }

  [createModal, joinModal].forEach(modal => {
    if (modal) {
      modal.addEventListener("click", event => {
        if (event.target === modal) modal.classList.remove("show");
      });
    }
  });

  // 7. ترتيب المجموعات
  if (sortGroups && groupsGrid) {
    sortGroups.addEventListener("change", () => {
      const cards = Array.from(groupsGrid.querySelectorAll(".group-card"));
      if (sortGroups.value === "members") {
        cards.sort((a, b) => Number(b.dataset.members || 0) - Number(a.dataset.members || 0));
      } else if (sortGroups.value === "popular") {
        cards.sort((a, b) => Number(b.dataset.popular || 0) - Number(a.dataset.popular || 0));
      } else {
        cards.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name, "ar"));
      }
      cards.forEach(card => groupsGrid.appendChild(card));
      filterGroups();
    });
  }
});
