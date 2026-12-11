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
          ? "<h4>🔔 الإشعارات</h4><p style='font-size:13px'>✦ تم إضافة ملخصات جديدة في المكتبة!</p>"
          : "<h4>✉ الرسائل</h4><p style='font-size:13px'><b>سارة:</b> شكراً على الملخص الجميل!</p>";
      });
    });
    document.addEventListener("click", () => panel.style.display = "none");
  }
  // 4. الفلترة والبحث والترتيب
  const categoryButtons = document.querySelectorAll(".category-card");
  const heroSearch = document.getElementById("heroSearch");
  const globalSearch = document.getElementById("globalSearch");
  const searchButton = document.getElementById("searchButton");
  const sortSelect = document.getElementById("sortSelect");
  const materialsGrid = document.getElementById("materialsGrid");
  const emptyState = document.getElementById("emptyState");

  let selectedCategory = "all";
  let searchText = "";

  function getMaterials() {
    return document.querySelectorAll(".material-card");
  }

  getMaterials().forEach((card, index) => {
    card.dataset.originalOrder = index;
  });

  function filterMaterials() {
    let visibleCount = 0;
    getMaterials().forEach(material => {
      const category = material.dataset.category;
      const name = (material.dataset.name || "").toLowerCase();
      const descEl = material.querySelector("p");
      const description = descEl ? descEl.textContent.toLowerCase() : "";

      const matchesCategory = selectedCategory === "all" || category === selectedCategory;
      const matchesSearch = name.includes(searchText) || description.includes(searchText);

      if (matchesCategory && matchesSearch) {
        material.style.display = "block";
        visibleCount++;
      } else {
        material.style.display = "none";
      }
    });
    if (emptyState) emptyState.classList.toggle("show", visibleCount === 0);
  }

  // مربعات "استكشف المكتبة" -> تفلتر وتنزل لقسم المصادر
  categoryButtons.forEach(button => {
    button.addEventListener("click", function () {
      categoryButtons.forEach(item => item.classList.remove("selected"));
      this.classList.add("selected");
      selectedCategory = this.dataset.category;
      filterMaterials();
      if (materialsGrid) {
        materialsGrid.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  function performSearch(value) {
    searchText = value.trim().toLowerCase();
    if (heroSearch) heroSearch.value = value;
    if (globalSearch) globalSearch.value = value;
    filterMaterials();
  }

  if (heroSearch) heroSearch.addEventListener("input", function () { performSearch(this.value); });
  if (globalSearch) globalSearch.addEventListener("input", function () { performSearch(this.value); });
  if (searchButton) searchButton.addEventListener("click", function () { performSearch(heroSearch.value); });

  if (sortSelect && materialsGrid) {
    sortSelect.addEventListener("change", function () {
      const cards = Array.from(getMaterials());
      if (this.value === "name") {
        cards.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name, "ar"));
      } else {
        cards.sort((a, b) => Number(a.dataset.originalOrder) - Number(b.dataset.originalOrder));
      }
      cards.forEach(card => materialsGrid.appendChild(card));
      filterMaterials();
    });
  }

  // 5. نافذة "عرض التفاصيل" مع زر التحميل والحفظ
  const modal = document.getElementById("materialModal");
  const modalTitle = document.getElementById("modalTitle");

  document.addEventListener("click", function (e) {
    const viewBtn = e.target.closest(".view-material");
    if (viewBtn && modal) {
      const card = viewBtn.closest(".material-card");
      const title = viewBtn.dataset.title || card.dataset.name;
      const desc = card.querySelector("p") ? card.querySelector("p").textContent : "";

      if (modalTitle) modalTitle.textContent = title;
      const modalBody = modal.querySelector("p");
      if (modalBody) modalBody.textContent = desc;

      // إضافة أزرار التحميل والحفظ لو مش موجودة
      let extraActions = modal.querySelector(".extra-modal-btns");
      if (!extraActions) {
        extraActions = document.createElement("div");
        extraActions.className = "extra-modal-btns";
        extraActions.style.cssText = "display:flex; gap:10px; margin-top:15px; justify-content:center;";
        extraActions.innerHTML = `
          <button type="button" id="downloadFileBtn" style="background:#141824; color:#fff; border:none; padding:8px 16px; border-radius:10px; cursor:pointer; font-family:'Cairo';">⬇ تحميل الملف (PDF)</button>
          <button type="button" id="saveFileBtn" style="background:#e9ecef; color:#222; border:none; padding:8px 16px; border-radius:10px; cursor:pointer; font-family:'Cairo';">🔖 حفظ في موادي</button>
        `;
        const okBtn = document.getElementById("modalOk");
        if (okBtn) okBtn.parentNode.insertBefore(extraActions, okBtn);

        document.getElementById("downloadFileBtn").onclick = () => alert("جاري تحميل الملف على جهازك... ✓");
        document.getElementById("saveFileBtn").onclick = function () {
          this.textContent = "تم الحفظ ✓";
          this.style.background = "#2b8a3e";
          this.style.color = "#fff";
        };
      }
      modal.classList.add("show");
    }
  });

  const closeModal = document.getElementById("closeModal");
  const modalOk = document.getElementById("modalOk");
  if (closeModal) closeModal.onclick = () => modal.classList.remove("show");
  if (modalOk) modalOk.onclick = () => modal.classList.remove("show");
  if (modal) modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("show"); };

   // 6. تفعيل زر "+ إضافة مصدر تعليمي" (رفع ملفات وصور حقيقية ومعاينتها)
  const uploadBtn = document.getElementById("uploadButton");
  if (uploadBtn && materialsGrid) {
    uploadBtn.addEventListener("click", function () {
      let upModal = document.getElementById("uploadResourceModal");
      if (!upModal) {
        upModal = document.createElement("div");
        upModal.id = "uploadResourceModal";
        upModal.style.cssText = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.75); display:flex; justify-content:center; align-items:center; z-index:9999; font-family:'Cairo',sans-serif;";
        upModal.innerHTML = `
          <div style="background:#141824; color:#fff; padding:24px; border-radius:16px; width:90%; max-width:420px; text-align:right; border:1px solid rgba(255,255,255,0.15);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
              <h3 style="margin:0; font-size:17px;">📤 رفع مصدر تعليمي جديد</h3>
              <button type="button" id="closeUpModal" style="background:none; border:none; color:#aaa; font-size:18px; cursor:pointer;">✕</button>
            </div>
            
            <label style="font-size:12px; color:#aaa;">عنوان الملف أو الصورة:</label>
            <input type="text" id="resTitle" placeholder="مثلاً: ملخص محاسبة أو صورة سبورة المحاضرة" style="width:100%; padding:9px; border-radius:8px; margin:5px 0 10px; border:none;">
            
            <label style="font-size:12px; color:#aaa;">التصنيف:</label>
            <select id="resCat" style="width:100%; padding:9px; border-radius:8px; margin:5px 0 10px; border:none; font-family:'Cairo';">
              <option value="summaries">ملخص</option>
              <option value="lectures">محاضرة</option>
              <option value="books">كتاب / مرجع</option>
              <option value="exams">امتحان</option>
              <option value="other">صور / مصادر أخرى</option>
            </select>
            
            <label style="font-size:12px; color:#aaa;">اسم المادة:</label>
            <input type="text" id="resSubject" placeholder="مثلاً: نظم معلومات" style="width:100%; padding:9px; border-radius:8px; margin:5px 0 10px; border:none;">
            
            <label style="font-size:12px; color:#aaa;">وصف مختصر:</label>
            <textarea id="resDesc" placeholder="اكتب تفاصيل عن الملف..." rows="2" style="width:100%; padding:9px; border-radius:8px; margin:5px 0 10px; border:none; font-family:'Cairo';"></textarea>
            
            <label style="font-size:12px; color:#d4af37; display:block; margin-bottom:5px;">اختر الملف أو الصورة من جهازك (PDF, Word, صور):</label>
            <input type="file" id="resFile" accept=".pdf,.doc,.docx,.ppt,.pptx,image/*" style="width:100%; background:rgba(255,255,255,0.08); padding:8px; border-radius:8px; margin-bottom:15px; font-size:12px; color:#fff;">
            
            <button type="button" id="submitResBtn" style="width:100%; background:#d4af37; color:#141824; font-weight:bold; border:none; padding:11px; border-radius:10px; cursor:pointer; font-family:'Cairo'; font-size:14px;">رفع ونشر في المكتبة ✓</button>
          </div>
        `;
        document.body.appendChild(upModal);

        document.getElementById("closeUpModal").onclick = () => upModal.style.display = "none";

        document.getElementById("submitResBtn").onclick = () => {
          const title = document.getElementById("resTitle").value.trim();
          const cat = document.getElementById("resCat").value;
          const subj = document.getElementById("resSubject").value.trim() || "عام";
          const desc = document.getElementById("resDesc").value.trim() || "مصدر تعليمي مرفوع بواسطة الطلاب.";
          const fileInput = document.getElementById("resFile");
          const file = fileInput.files[0];

          if (!title) return alert("من فضلك اكتب عنوان الملف أولاً.");
          if (!file) return alert("من فضلك اختر ملفاً أو صورة من جهازك لرفعها.");

          // إنشاء رابط مؤقت للملف أو الصورة المرفوعة
          const fileURL = URL.createObjectURL(file);
          const fileExt = file.name.split('.').pop().toUpperCase();
          const fileSize = (file.size / (1024 * 1024)).toFixed(1) + " MB";
          const catNames = { summaries: "ملخص", lectures: "محاضرة", books: "كتاب", exams: "امتحان", other: "صورة / مصدر" };

          const newCard = document.createElement("article");
          newCard.className = "material-card";
          newCard.dataset.category = cat;
          newCard.dataset.name = title;
          newCard.dataset.fileUrl = fileURL;
          newCard.dataset.fileName = file.name;
          newCard.dataset.originalOrder = "-1";

          newCard.innerHTML = `
            <div class="material-top" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <span class="badge">${catNames[cat] || "مصدر"}</span>
              <span class="material-icon">${file.type.startsWith("image/") ? "🖼" : "▤"}</span>
            </div>
            <h3>${title}</h3>
            <p>${desc}</p>
            <div class="material-meta" style="display:flex; justify-content:space-between; font-size:12px; color:#888; margin:12px 0;">
              <span>${subj}</span>
              <span>${fileExt} · ${fileSize}</span>
            </div>
            <button type="button" class="view-material" data-title="${title}">عرض التفاصيل ←</button>
          `;

          materialsGrid.prepend(newCard);
          upModal.style.display = "none";
          document.getElementById("resTitle").value = "";
          document.getElementById("resDesc").value = "";
          fileInput.value = "";
          filterMaterials();
        };
      }
      upModal.style.display = "flex";
    });
  }

  // ربط زرار التحميل في نافذة التفاصيل بالملف الحقيقي المرفوع
  document.addEventListener("click", function (e) {
    const viewBtn = e.target.closest(".view-material");
    if (viewBtn) {
      const card = viewBtn.closest(".material-card");
      const fileUrl = card.dataset.fileUrl;
      const fileName = card.dataset.fileName || "file.pdf";
      setTimeout(() => {
        const dlBtn = document.getElementById("downloadFileBtn");
        if (dlBtn) {
          dlBtn.onclick = () => {
            if (fileUrl) {
              const a = document.createElement("a");
              a.href = fileUrl;
              a.download = fileName;
              a.click();
            } else {
              alert("هذا ملف تجريبي، جرب رفع ملف من جهازك لتحميله ومعاينته!");
            }
          };
        }
      }, 50);
    }
  });

  filterMaterials();
});
