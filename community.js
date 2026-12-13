
document.addEventListener("DOMContentLoaded", function () {
  // 1. تحميل بيانات الطالب الحقيقية وعرضها مكان "نور"
  const savedUser = JSON.parse(localStorage.getItem("aspireUser")) || {};
  const firstName = savedUser.fullName ? savedUser.fullName.split(" ")[0] : "نور";
  const fullName = savedUser.fullName || "نور";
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
    panel.style.cssText = "display:none; position:absolute; top:65px; left:20px; width:260px; background:#141824; color:#fff; border:1px solid #333; border-radius:12px; padding:14px; z-index:1000; text-align:right;";
    topbar.appendChild(panel);

    document.querySelectorAll(".top-actions .icon-btn").forEach(btn => {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const title = this.getAttribute("title");
        panel.style.display = "block";
        panel.innerHTML = (title === "الإشعارات")
          ? "<h4>🔔 الإشعارات</h4><p style='font-size:13px'>✦ أهلاً بك في مجتمع الطلاب!</p>"
          : "<h4>✉ الرسائل</h4><p style='font-size:13px'><b>سارة:</b> ممكن ملخص المحاضرة؟</p>";
      });
    });
    document.addEventListener("click", () => panel.style.display = "none");
  }

  const searchInput = document.querySelector(".search-box input");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const q = this.value.toLowerCase();
      document.querySelectorAll(".post-card").forEach(post => {
        post.style.display = post.textContent.toLowerCase().includes(q) ? "block" : "none";
      });
    });
  }
  // 4. الفلترة والترتيب وكتابة المنشورات
  const composer = document.getElementById("composer");
  const postText = document.getElementById("postText");
  const postCategory = document.getElementById("postCategory");
  const publishPost = document.getElementById("publishPost");
  const postsList = document.getElementById("postsList");
  const composerMessage = document.getElementById("composerMessage");
  const postCount = document.getElementById("postCount");
  let currentFilter = "all";

  const openComp = document.getElementById("openComposer");
  if (openComp && composer) {
    openComp.addEventListener("click", () => {
      composer.scrollIntoView({ behavior: "smooth", block: "center" });
      postText.focus();
    });
  }

  function updatePostCount() {
    if (postCount && postsList) {
      postCount.textContent = String(postsList.querySelectorAll(".post-card").length).padStart(2, "0");
    }
  }

  function filterPosts() {
    document.querySelectorAll(".post-card").forEach(post => {
      const cat = post.dataset.category;
      post.style.display = (currentFilter === "all" || cat === currentFilter) ? "block" : "none";
    });
  }

  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", function () {
      document.querySelectorAll(".tab").forEach(item => item.classList.remove("active"));
      this.classList.add("active");
      currentFilter = this.dataset.filter;
      filterPosts();
    });
  });

  const sortSelect = document.getElementById("sortPosts");
  if (sortSelect && postsList) {
    sortSelect.addEventListener("change", function () {
      const posts = Array.from(postsList.querySelectorAll(".post-card"));
      if (this.value === "popular") {
        posts.sort((a, b) => Number(b.dataset.likes || 0) - Number(a.dataset.likes || 0));
      } else {
        posts.sort((a, b) => Number(b.dataset.time || 0) - Number(a.dataset.time || 0));
      }
      posts.forEach(post => postsList.appendChild(post));
      filterPosts();
    });
  }

  // 5. نشر منشور جديد باسمك الحقيقي (بدون رسالة تجريبية)
  if (publishPost && postsList) {
    publishPost.addEventListener("click", function () {
      const content = postText.value.trim();
      if (!content) {
        if (composerMessage) composerMessage.textContent = "اكتبي محتوى المنشور أولاً.";
        postText.focus();
        return;
      }

      const category = postCategory.value;
      const labels = { question: "سؤال", achievement: "إنجاز", discussion: "نقاش" };

      const article = document.createElement("article");
      article.className = "post-card";
      article.dataset.category = category;
      article.dataset.likes = "0";
      article.dataset.time = String(Date.now());

      article.innerHTML = `
        <div class="post-header">
          <div class="avatar">${letter}</div>
          <div class="post-author">
            <strong>${fullName}</strong>
            <small>${role} · الآن</small>
          </div>
          <span class="post-type">${labels[category] || "نقاش"}</span>
<button type="button" class="delete-post-btn" title="حذف المنشور" style="background:none; border:none; color:#e03131; cursor:pointer; font-size:15px; margin-right:8px;">🗑</button>

        </div>
        <p class="post-content">${content}</p>
        <div class="post-footer">
          <button class="like-btn">♡ <span>0</span> إعجاب</button>
          <button class="comment-btn">◯ تعليق</button>
          <button class="share-btn">↗ مشاركة</button>
        </div>
      `;

      postsList.prepend(article);
      postText.value = "";
      if (composerMessage) composerMessage.textContent = "";
      updatePostCount();
      currentFilter = "all";
      document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.filter === "all"));
      filterPosts();
    });
  }

  // 6. التفاعلات (الإعجاب بالعداد + التعليق بالإيموجي + المشاركة)
  if (postsList) {
    postsList.addEventListener("click", function (event) {
      const card = event.target.closest(".post-card");
      if (!card) return;
// حذف المنشور عند الضغط على 🗑
const deleteButton = event.target.closest(".delete-post-btn");
if (deleteButton) {
  if (confirm("هل أنت متأكد من حذف هذا المنشور؟")) {
    card.remove();
    updatePostCount();
  }
  return;
}

      // أ) الإعجاب
      const likeButton = event.target.closest(".like-btn");
      if (likeButton) {
        const number = likeButton.querySelector("span");
        let likes = Number(card.dataset.likes || 0);
        if (likeButton.classList.contains("liked")) {
          likes--;
          likeButton.classList.remove("liked");
          likeButton.style.color = "";
        } else {
          likes++;
          likeButton.classList.add("liked");
          likeButton.style.color = "#e03131";
        }
        card.dataset.likes = String(likes);
        if (number) number.textContent = likes;
        return;
      }

      // ب) التعليق بالإيموجي
      const commentButton = event.target.closest(".comment-btn");
      if (commentButton) {
        let box = card.querySelector(".com-box");
        if (!box) {
          box = document.createElement("div");
          box.className = "com-box";
          box.style.cssText = "margin-top:12px; padding-top:10px; border-top:1px solid #eee;";
          box.innerHTML = `
            <div class="c-list" style="margin-bottom:6px;"></div>
            <div style="margin-bottom:6px;">
              ${["👏","✨","🔥","💡","❤️"].map(m => `<button type="button" class="em" style="border:none;background:#eee;margin-left:4px;border-radius:5px;cursor:pointer;padding:2px 6px;">${m}</button>`).join("")}
            </div>
            <div style="display:flex;gap:6px;">
              <input type="text" placeholder="اكتب تعليقك..." style="flex:1;padding:6px 12px;border-radius:15px;border:1px solid #ccc;font-family:'Cairo';">
              <button type="button" class="send-c" style="background:#141824;color:#fff;border:none;border-radius:15px;padding:5px 14px;cursor:pointer;font-family:'Cairo';">إرسال</button>
            </div>`;
          card.appendChild(box);
          box.querySelectorAll(".em").forEach(b => b.onclick = () => {
            const inp = box.querySelector("input");
            inp.value += b.textContent;
            inp.focus();
          });
          box.querySelector(".send-c").onclick = () => {
            const inp = box.querySelector("input");
            if (!inp.value.trim()) return;
            box.querySelector(".c-list").innerHTML += `<div style="background:#f5f5f5;padding:6px 10px;border-radius:8px;margin-bottom:4px;font-size:13px;"><b>${firstName}:</b> ${inp.value}</div>`;
            inp.value = "";
          };
        } else {
          box.style.display = box.style.display === "none" ? "block" : "none";
        }
        return;
      }

      // ج) المشاركة
      const shareButton = event.target.closest(".share-btn");
      if (shareButton) {
        const pText = card.querySelector(".post-content").textContent.trim();
        const ch = prompt("اختر رقم المشاركة:\n1 - مشاركة عبر واتساب\n2 - نسخ نص المنشور\n3 - مشاركة مع أصدقائك داخل التطبيق");
        if (ch === "1") window.open(`https://wa.me{encodeURIComponent(pText + " - عبر ASPIRE NATION")}`, "_blank");
        if (ch === "2") { navigator.clipboard.writeText(pText); alert("تم نسخ نص المنشور بنجاح ✓"); }
        if (ch === "3") alert("تمت مشاركة المنشور مع أصدقائك داخل التطبيق بنجاح ✓");
      }
    });
  }

  updatePostCount();
})

// =====================================
// ASPIRE NATION - COMMUNITY USER DATA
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

    // إظهار اسم المستخدم
    document.querySelectorAll(".profile-mini strong").forEach(el => {
      el.textContent = "مرحباً، " + fullName;
    });

    document.querySelectorAll(".top-avatar, .profile-mini .avatar").forEach(el => {
      el.textContent = fullName.trim().charAt(0);
    });

    // إخفاء المنشورات التجريبية
    const posts = document.getElementById("postsContainer");

    if (posts) {
      posts.replaceChildren();

      const emptyMessage = document.createElement("p");
      emptyMessage.textContent = "لا توجد منشورات حتى الآن. كن أول من يشارك!";
      posts.appendChild(emptyMessage);
    }

  } catch (error) {
    console.error("Community error:", error);
  }
});
  // =====================================
// COMMUNITY - إزالة البيانات التجريبية
// =====================================

document.addEventListener("DOMContentLoaded", function () {

  // إزالة المنشورات التجريبية
  const postsContainer = document.getElementById("postsContainer");

  if (postsContainer) {
    postsContainer.replaceChildren();
  }

  // تصفير أعداد مساحة المجتمع
  document.querySelectorAll(".community-stats strong, .community-stats h3")
    .forEach(el => {
      if (/^\d+$/.test(el.textContent.trim())) {
        el.textContent = "0";
      }
    });

  // إزالة المواضيع الرائجة التجريبية
  document.querySelectorAll(".trending-topics .topic, .trending-topics .trend-item")
    .forEach(el => el.remove());

});