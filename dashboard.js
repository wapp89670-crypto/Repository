 document.addEventListener("DOMContentLoaded", async function () {
  // 1. قراءة بيانات المستخدم الحقيقي من Supabase
  const { data, error } = await db.auth.getUser();

  if (error || !data.user) {
    window.location.href = "login.html";
    return;
  }

  const currentUser = data.user;
  const userData = currentUser.user_metadata || {};

  const fullName =
    userData.full_name ||
    currentUser.email.split("@")[0];

  const firstName = fullName.split(" ")[0];

  const role =
    userData.faculty ||
    "طالبة • عضو جديد";

  const letter = firstName.charAt(0).toUpperCase();

  const sideName = document.querySelector(".profile-mini strong");
  const sideRole = document.querySelector(".profile-mini small");
  const welcomeTitle = document.querySelector(".welcome-card h1");

  if (sideName) sideName.textContent = "مرحبًا، " + firstName;
  if (sideRole) sideRole.textContent = role;

  if (welcomeTitle) {
    welcomeTitle.innerHTML =
      `أهلاً بعودتك، ${firstName} <span>✦</span>`;
  }

  document.querySelectorAll(".avatar, .top-avatar").forEach(el => {
    if (el.textContent.trim() === "N") {
      el.textContent = letter;
    }
  });
   

  // 2. القائمة الجانبية
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => sidebar.classList.toggle("open"));
  }

  // 3. تأكيد تسجيل الخروج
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

  // 4. أزرار الإشعارات والرسائل اللي فوق
  const topbar = document.querySelector(".topbar");
  if (topbar) {
    topbar.style.position = "relative";
    const panel = document.createElement("div");
    panel.style.cssText = "display:none; position:absolute; top:65px; left:20px; width:260px; background:#141824; color:#fff; border:1px solid #333; border-radius:12px; padding:14px; z-index:1000; text-align:right;";
    topbar.appendChild(panel);

    document.querySelectorAll(".top-actions .icon-btn").forEach(btn => {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const title = this.getAttribute("title");
        panel.style.display = "block";
        panel.innerHTML = (title === "الإشعارات")
          ? "<h4>🔔 الإشعارات</h4><p style='font-size:13px'>✦ أهلاً بك في ASPIRE NATION!</p>"
          : "<h4>✉ الرسائل</h4><p style='font-size:13px'><b>سارة:</b> ممكن ملخص المحاضرة؟</p>";
      });
    });
    document.addEventListener("click", () => panel.style.display = "none");
  }
  // 5. نشر منشور جديد
  const postInput = document.getElementById("postInput");
  const publishPost = document.getElementById("publishPost");
  const postsContainer = document.getElementById("postsContainer");

  if (publishPost && postInput && postsContainer) {
    publishPost.addEventListener("click", function () {
      const content = postInput.value.trim();
      if (!content) return alert("اكتبي محتوى المنشور أولاً.");

      const article = document.createElement("article");
      article.className = "post-card";
      article.innerHTML = `
        <div class="post-header">
          <div class="avatar">${letter}</div>
          <div class="post-user"><strong>${fullName}</strong><small>${role} · الآن</small></div>
        </div>
        <p class="post-text">${content}</p>
        <div class="post-actions">
          <button class="like-btn">♡ <span>إعجاب</span></button>
          <button>◯ <span>تعليق</span></button>
          <button>↗ <span>مشاركة</span></button>
        </div>`;
      postsContainer.prepend(article);
      postInput.value = "";
    });
  }

  // 6. الإعجاب والتعليق بالإيموجي والمشاركة
  document.addEventListener("click", function (e) {
    const btn = e.target.closest(".post-actions button");
    if (!btn) return;
    const text = btn.textContent.trim();
    const card = btn.closest(".post-card");

    if (text.includes("إعجاب")) {
      btn.classList.toggle("liked");
      btn.innerHTML = btn.classList.contains("liked") ? "♥ <span>تم الإعجاب</span>" : "♡ <span>إعجاب</span>";
      btn.style.color = btn.classList.contains("liked") ? "#e03131" : "";
    } 
    else if (text.includes("تعليق")) {
      let box = card.querySelector(".com-box");
      if (!box) {
        box = document.createElement("div");
        box.className = "com-box";
        box.style.cssText = "margin-top:10px; padding-top:10px; border-top:1px solid #eee;";
        box.innerHTML = `
          <div class="c-list"></div>
          <div style="margin:5px 0;">
            ${["👏","✨","🔥","❤️"].map(m => `<button type="button" class="em" style="border:none;background:#eee;margin-left:4px;border-radius:5px;cursor:pointer;">${m}</button>`).join("")}
          </div>
          <div style="display:flex;gap:5px;">
            <input type="text" placeholder="اكتب تعليقك..." style="flex:1;padding:6px 10px;border-radius:15px;border:1px solid #ccc;">
            <button type="button" class="send-c" style="background:#141824;color:#fff;border:none;border-radius:15px;padding:5px 12px;cursor:pointer;">إرسال</button>
          </div>`;
        card.appendChild(box);
        box.querySelectorAll(".em").forEach(b => b.onclick = () => box.querySelector("input").value += b.textContent);
        box.querySelector(".send-c").onclick = () => {
          const inp = box.querySelector("input");
          if (!inp.value.trim()) return;
          box.querySelector(".c-list").innerHTML += `<div style="background:#f5f5f5;padding:5px 10px;border-radius:8px;margin-bottom:4px;font-size:13px;"><b>${firstName}:</b> ${inp.value}</div>`;
          inp.value = "";
        };
      } else {
        box.style.display = box.style.display === "none" ? "block" : "none";
      }
    } 
    else if (text.includes("مشاركة")) {
      const pText = card.querySelector(".post-text").textContent.trim();
      const ch = prompt("اختر رقم المشاركة:\n1 - واتساب\n2 - نسخ النص\n3 - مشاركة مع أصدقائك بالتطبيق");
      if (ch === "1") window.open(`https://wa.me{encodeURIComponent(pText)}`, "_blank");
      if (ch === "2") { navigator.clipboard.writeText(pText); alert("تم نسخ النص ✓"); }
      if (ch === "3") alert("تمت المشاركة مع أصدقائك داخل التطبيق ✓");
    }
  });

  // 7. المجموعات + المكتبة + عرض الكل
  document.querySelectorAll(".suggestion button").forEach(b => {
    b.onclick = function () { this.textContent = "✓"; this.disabled = true; };
  });

  const libLink = document.querySelector(".library-link");
  if (libLink) libLink.onclick = (e) => { e.preventDefault(); window.location.href = "library.html"; };

  const viewAll = document.querySelector(".feed-section .text-btn");
  if (viewAll) viewAll.onclick = () => window.location.href = "community.html";
});

// =====================================
// ASPIRE NATION - بيانات المستخدم الحقيقية
// =====================================
document.addEventListener("DOMContentLoaded", async function () {
  try {
    const { data: { session }, error } = await db.auth.getSession();

    if (error) throw error;

    if (!session) {
      window.location.href = "login.html";
      return;
    }

    const user = session.user;
    const fullName =
      user.user_metadata?.full_name ||
      user.email?.split("@")[0] ||
      "عضو جديد";

    // إظهار اسم المستخدم الحقيقي
    const profileName = document.querySelector(".profile-mini strong");
    const welcomeName = document.querySelector(".welcome-card h1");
    const profileAvatar = document.querySelector(".profile-mini .avatar");
    const topAvatar = document.querySelector(".top-avatar");

    if (profileName) profileName.textContent = "مرحباً، " + fullName;
    if (welcomeName) welcomeName.textContent = "أهلاً بعودتك، " + fullName;

    const firstLetter = fullName.trim().charAt(0);
    if (profileAvatar) profileAvatar.textContent = firstLetter;
    if (topAvatar) topAvatar.textContent = firstLetter;

    // إخفاء المنشورات التجريبية
    const posts = document.getElementById("postsContainer");
    if (posts) posts.replaceChildren();

    // تصفير الإحصائيات التجريبية
    document.querySelectorAll(".stats-grid .stat-card strong")
      .forEach(item => item.textContent = "0");

    // إخفاء المجموعات المقترحة التجريبية
    document.querySelectorAll("#groups .suggestion")
      .forEach(item => item.remove());

    // تصفير التقدم التجريبي
    const progressText = document.querySelector("#journey .progress-info span");
    const progressFill = document.querySelector("#journey .progress-fill");

    if (progressText) progressText.textContent = "0%";
    if (progressFill) progressFill.style.width = "0%";

  } catch (error) {
    console.error("Dashboard error:", error);
  }
});
