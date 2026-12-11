
const notifications = [
  {
    id: 1,
    type: "social",
    icon: "♥",
    title: "تفاعل جديد على منشورك",
    description: "أعجبت سارة محمد بمنشورك حول تنظيم الوقت وتحقيق الأهداف.",
    time: "منذ 10 دقائق",
    date: "today",
    read: false
  },
  {
    id: 2,
    type: "study",
    icon: "▤",
    title: "تمت إضافة مادة تعليمية جديدة",
    description: "تمت إضافة ملخص جديد في مكتبة كلية الهندسة: أساسيات البرمجة.",
    time: "منذ 35 دقيقة",
    date: "today",
    read: false
  },
  {
    id: 3,
    type: "messages",
    icon: "✉",
    title: "رسالة جديدة من أحمد",
    description: "أحمد علي: هل يمكننا مراجعة المحاضرة معًا اليوم؟",
    time: "منذ ساعة",
    date: "today",
    read: false
  },
  {
    id: 4,
    type: "social",
    icon: "♙",
    title: "متابع جديد",
    description: "بدأت مريم خالد بمتابعة ملفك الشخصي.",
    time: "منذ 3 ساعات",
    date: "today",
    read: false
  },
  {
    id: 5,
    type: "study",
    icon: "♧",
    title: "دعوة للانضمام إلى مجموعة دراسية",
    description: "تمت دعوتك للانضمام إلى مجموعة تعلم تطوير الويب.",
    time: "منذ 5 ساعات",
    date: "today",
    read: false
  },
  {
    id: 6,
    type: "social",
    icon: "☷",
    title: "تعليق جديد على منشورك",
    description: "كتبت ندى: مشاركة رائعة، استفدت كثيرًا من هذه المعلومات.",
    time: "أمس",
    date: "week",
    read: true
  },
  {
    id: 7,
    type: "system",
    icon: "✦",
    title: "مرحبًا بك في ASPIRE NATION",
    description: "ابدأ رحلتك التعليمية، وتواصل مع الطلاب وشارك المعرفة والطموح.",
    time: "منذ يومين",
    date: "week",
    read: true
  },
  {
    id: 8,
    type: "study",
    icon: "✓",
    title: "تم تحديث قسم الاختبارات",
    description: "أصبحت هناك اختبارات تدريبية جديدة متاحة في المكتبة التعليمية.",
    time: "منذ 4 أيام",
    date: "week",
    read: true
  }
];

const list = document.getElementById("notificationList");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const dateFilter = document.getElementById("dateFilter");
const filterTabs = document.getElementById("filterTabs");
const filterArea = document.getElementById("filterArea");
const toast = document.getElementById("toast");

let currentFilter = "all";
let searchText = "";
let currentDate = "all";
let toastTimer;

/* رسالة صغيرة للمستخدم */
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/* حساب الإشعارات */
function updateCounters() {
  const total = notifications.length;
  const unread = notifications.filter(n => !n.read).length;
  const read = total - unread;

  document.getElementById("totalCount").textContent = total;
  document.getElementById("unreadCount").textContent = unread;
  document.getElementById("readCount").textContent = read;

  document.getElementById("allTabCount").textContent = total;
  document.getElementById("sidebarCount").textContent = unread;

  document.getElementById("sidebarCount").style.display =
    unread === 0 ? "none" : "inline-block";
}

/* تحديد الإشعارات المناسبة للفلاتر */
function getFilteredNotifications() {
  return notifications.filter(notification => {

    const matchesType =
      currentFilter === "all" ||
      (currentFilter === "unread" && !notification.read) ||
      notification.type === currentFilter;

    const text = (
      notification.title + " " + notification.description
    ).toLowerCase();

    const matchesSearch = text.includes(searchText.toLowerCase());

    const matchesDate =
      currentDate === "all" ||
      notification.date === currentDate;

    return matchesType && matchesSearch && matchesDate;
  });
}

/* إنشاء بطاقة الإشعار */
function createNotificationElement(notification) {
  const item = document.createElement("article");

  item.className = "notification-item";

  if (!notification.read) {
    item.classList.add("unread");
  }

  const symbol = document.createElement("div");
  symbol.className = "notification-symbol symbol-" + notification.type;
  symbol.textContent = notification.icon;

  const body = document.createElement("div");
  body.className = "notification-body";

  const title = document.createElement("h3");
  title.className = "notification-title";
  title.textContent = notification.title;

  const description = document.createElement("p");
  description.className = "notification-description";
  description.textContent = notification.description;

  const time = document.createElement("div");
  time.className = "notification-time";
  time.textContent = notification.time;

  body.append(title, description, time);

  const actions = document.createElement("div");
  actions.className = "notification-actions";

  const readButton = document.createElement("button");
  readButton.textContent = notification.read ? "غير مقروء" : "مقروء";
  readButton.title = notification.read
    ? "تحديد كغير مقروء"
    : "تحديد كمقروء";

  readButton.addEventListener("click", () => {
    notification.read = !notification.read;

    showToast(
      notification.read
        ? "تم تحديد الإشعار كمقروء"
        : "تم تحديد الإشعار كغير مقروء"
    );

    renderNotifications();
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "حذف";
  deleteButton.title = "حذف الإشعار";

  deleteButton.addEventListener("click", () => {
    const index = notifications.findIndex(n => n.id === notification.id);

    if (index !== -1) {
      notifications.splice(index, 1);
      showToast("تم حذف الإشعار");
      renderNotifications();
    }
  });

  actions.append(readButton, deleteButton);

  const status = document.createElement("div");

  if (!notification.read) {
    status.className = "unread-dot";
    status.title = "إشعار غير مقروء";
  } else {
    status.className = "read-label";
    status.textContent = "تمت القراءة";
  }

  item.append(symbol, body, actions, status);

  return item;
}

/* عرض الإشعارات */
function renderNotifications() {
  list.innerHTML = "";

  const filtered = getFilteredNotifications();

  filtered.forEach(notification => {
    list.appendChild(createNotificationElement(notification));
  });

  emptyState.hidden = filtered.length !== 0;
  list.hidden = filtered.length === 0;

  document.getElementById("resultsText").textContent =
    `عرض ${filtered.length} من ${notifications.length} إشعار`;

  updateCounters();
}

/* أزرار التصنيف */
filterTabs.addEventListener("click", event => {
  const button = event.target.closest(".filter-tab");

  if (!button) return;

  document.querySelectorAll(".filter-tab").forEach(tab => {
    tab.classList.remove("active");
  });

  button.classList.add("active");
  currentFilter = button.dataset.filter;

  renderNotifications();
});

/* البحث */
searchInput.addEventListener("input", event => {
  searchText = event.target.value.trim();
  renderNotifications();
});

/* فلتر التاريخ */
dateFilter.addEventListener("change", event => {
  currentDate = event.target.value;
  renderNotifications();
});

/* تعليم الكل كمقروء */
document.getElementById("markAllBtn").addEventListener("click", () => {
  const unread = notifications.filter(n => !n.read);

  if (unread.length === 0) {
    showToast("كل الإشعارات مقروءة بالفعل");
    return;
  }

  notifications.forEach(notification => {
    notification.read = true;
  });

  showToast("تم تعليم جميع الإشعارات كمقروءة");
  renderNotifications();
});

/* حذف الإشعارات المقروءة */
document.getElementById("clearReadBtn").addEventListener("click", () => {
  const before = notifications.length;

  for (let i = notifications.length - 1; i >= 0; i--) {
    if (notifications[i].read) {
      notifications.splice(i, 1);
    }
  }

  const deleted = before - notifications.length;

  if (deleted === 0) {
    showToast("لا توجد إشعارات مقروءة لحذفها");
  } else {
    showToast(`تم حذف ${deleted} إشعارات مقروءة`);
  }

  renderNotifications();
});

/* إعادة عرض كل الإشعارات */
document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  currentFilter = "all";
  currentDate = "all";
  searchText = "";

  searchInput.value = "";
  dateFilter.value = "all";

  document.querySelectorAll(".filter-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.filter === "all");
  });

  renderNotifications();
});

/* إظهار وإخفاء الفلاتر الإضافية */
document.getElementById("filterToggle").addEventListener("click", () => {
  filterArea.classList.toggle("filters-hidden");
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

/* الوضع الليلي */
document.getElementById("themeButton").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");

  document.getElementById("themeButton").textContent =
    isDark ? "☾" : "☼";

  showToast(isDark ? "تم تفعيل الوضع الليلي" : "تم تفعيل الوضع الفاتح");
});

/* التشغيل الأول */
renderNotifications();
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
