
const faqData = [
  {
    id: 1,
    category: "account",
    question: "كيف يمكنني تعديل بيانات حسابي؟",
    answer: "افتحي صفحة الإعدادات، ثم اختاري الحساب الشخصي. يمكنك تعديل الاسم والجامعة والتخصص والنبذة التعريفية، وبعد ذلك اضغطي على حفظ التغييرات."
  },
  {
    id: 2,
    category: "account",
    question: "كيف أغير صورتي الشخصية؟",
    answer: "انتقلي إلى الإعدادات ثم الحساب الشخصي، واضغطي على تغيير الصورة واختاري صورة من جهازك."
  },
  {
    id: 3,
    category: "study",
    question: "كيف أجد المواد الدراسية الخاصة بتخصصي؟",
    answer: "افتحي المكتبة التعليمية، واستخدمي خيارات البحث والتصنيف للوصول إلى المواد والملخصات والملفات المناسبة لتخصصك."
  },
  {
    id: 4,
    category: "study",
    question: "هل يمكنني مشاركة ملف تعليمي مع الطلاب؟",
    answer: "تتيح المنصة مساحة لمشاركة المواد التعليمية. ستعتمد إمكانية رفع الملفات ومراجعتها ونشرها على الصلاحيات التي سيتم تفعيلها في النسخة المتصلة بالخادم."
  },
  {
    id: 5,
    category: "groups",
    question: "كيف أنضم إلى مجموعة دراسية؟",
    answer: "افتحي مجموعات الدراسة، وابحثي عن المجموعة المناسبة، ثم استخدمي خيار الانضمام إذا كانت المجموعة تسمح بذلك."
  },
  {
    id: 6,
    category: "groups",
    question: "هل يمكنني إنشاء مجموعة دراسية؟",
    answer: "يمكن أن تتيح المنصة إنشاء مجموعات حسب التخصص أو المادة أو الاهتمام الدراسي، مع تحديد اسم المجموعة ووصفها وأعضائها."
  },
  {
    id: 7,
    category: "privacy",
    question: "كيف أتحكم في خصوصية حسابي؟",
    answer: "من صفحة الإعدادات اختاري الخصوصية، ويمكنك التحكم في ظهور ملفك وبياناتك الدراسية وحالة الاتصال والسماح بالرسائل."
  },
  {
    id: 8,
    category: "privacy",
    question: "كيف أحافظ على أمان حسابي؟",
    answer: "استخدمي كلمة مرور قوية، ولا تشاركي بيانات تسجيل الدخول مع أي شخص. في النسخة الكاملة ستتوفر أدوات أمان إضافية حسب نظام الحسابات."
  },
  {
    id: 9,
    category: "community",
    question: "كيف أتفاعل مع منشورات الطلاب؟",
    answer: "يمكنك تصفح المجتمع والتفاعل مع المنشورات من خلال الإعجاب والتعليق ومتابعة الطلاب، حسب الخصائص المتاحة في حسابك."
  },
  {
    id: 10,
    category: "messages",
    question: "أين أجد الرسائل الجديدة؟",
    answer: "افتحي صفحة الرسائل من القائمة الجانبية للوصول إلى المحادثات. أما الإشعارات فتجدينها في صفحة الإشعارات."
  }
];

const faqList = document.getElementById("faqList");
const noResults = document.getElementById("noResults");
const faqCount = document.getElementById("faqCount");
const helpSearch = document.getElementById("helpSearch");

let activeCategory = "all";
let searchValue = "";

/* رسالة تنبيه */
let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* عرض الأسئلة */
function renderFAQs() {
  faqList.innerHTML = "";

  const results = faqData.filter(item => {
    const matchesCategory =
      activeCategory === "all" ||
      item.category === activeCategory;

    const searchText =
      (item.question + " " + item.answer).toLowerCase();

    const matchesSearch =
      searchText.includes(searchValue.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  results.forEach(item => {
    const card = document.createElement("article");
    card.className = "faq-item";

    const question = document.createElement("button");
    question.className = "faq-question";
    question.type = "button";

    const questionText = document.createElement("span");
    questionText.textContent = item.question;

    const plus = document.createElement("span");
    plus.className = "faq-plus";
    plus.textContent = "+";

    question.append(questionText, plus);

    const answer = document.createElement("div");
    answer.className = "faq-answer";
    answer.textContent = item.answer;

    question.addEventListener("click", () => {
      const wasOpen = card.classList.contains("open");

      document.querySelectorAll(".faq-item").forEach(other => {
        other.classList.remove("open");
      });

      if (!wasOpen) {
        card.classList.add("open");
      }
    });

    card.append(question, answer);
    faqList.appendChild(card);
  });

  faqCount.textContent = `${results.length} سؤال`;
  noResults.hidden = results.length !== 0;
  faqList.hidden = results.length === 0;
}

/* تصنيفات الأسئلة */
document.getElementById("faqTabs").addEventListener("click", event => {
  const button = event.target.closest(".faq-tab");

  if (!button) return;

  activeCategory = button.dataset.filter;

  document.querySelectorAll(".faq-tab").forEach(tab => {
    tab.classList.toggle("active", tab === button);
  });

  renderFAQs();
});

/* البحث */
function searchFAQs() {
  searchValue = helpSearch.value.trim();
  renderFAQs();
}

document.getElementById("searchBtn").addEventListener("click", searchFAQs);

helpSearch.addEventListener("input", () => {
  searchFAQs();
});

helpSearch.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    searchFAQs();
  }
});

/* اختيار تصنيف من البطاقات */
document.getElementById("categoryGrid").addEventListener("click", event => {
  const card = event.target.closest(".category-card");

  if (!card) return;

  const category = card.dataset.category;

  activeCategory = category;
  searchValue = "";
  helpSearch.value = "";

  document.querySelectorAll(".faq-tab").forEach(tab => {
    tab.classList.toggle(
      "active",
      tab.dataset.filter === category
    );
  });

  document.querySelectorAll(".category-card").forEach(item => {
    item.classList.toggle("selected", item === card);
  });

  renderFAQs();

  document.querySelector(".faq-section").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* تحميل طلبات الدعم المحفوظة */
function getTickets() {
  try {
    return JSON.parse(localStorage.getItem("aspireSupportTickets")) || [];
  } catch (error) {
    return [];
  }
}

/* حفظ طلبات الدعم */
function saveTickets(tickets) {
  localStorage.setItem(
    "aspireSupportTickets",
    JSON.stringify(tickets)
  );
}

/* عرض طلبات الدعم */
function renderTickets() {
  const ticketList = document.getElementById("ticketList");
  const ticketsEmpty = document.getElementById("ticketsEmpty");
  const ticketTotal = document.getElementById("ticketTotal");

  const tickets = getTickets();

  ticketList.innerHTML = "";

  ticketTotal.textContent = `${tickets.length} طلب`;

  tickets.forEach(ticket => {
    const card = document.createElement("article");
    card.className = "ticket-card";

    const info = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = ticket.subject;

    const description = document.createElement("p");
    description.textContent =
      `${ticket.category} — ${ticket.date}`;

    info.append(title, description);

    const meta = document.createElement("div");
    meta.className = "ticket-meta";

    const id = document.createElement("span");
    id.className = "ticket-id";
    id.textContent = ticket.id;

    const status = document.createElement("span");
    status.className = "ticket-status";
    status.textContent = ticket.status;

    meta.append(id, status);
    card.append(info, meta);

    ticketList.appendChild(card);
  });

  ticketsEmpty.hidden = tickets.length !== 0;
  ticketList.hidden = tickets.length === 0;
}

/* إرسال طلب الدعم */
document.getElementById("supportForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("supportName").value.trim();
  const email = document.getElementById("supportEmail").value.trim();
  const category = document.getElementById("supportCategory").value;
  const subject = document.getElementById("supportSubject").value.trim();
  const message = document.getElementById("supportMessage").value.trim();

  if (!name || !email || !category || !subject || !message) {
    showToast("من فضلك املئي جميع البيانات.");
    return;
  }

  const tickets = getTickets();

  const ticket = {
    id: "AN-" + Date.now().toString().slice(-7),
    name,
    email,
    category,
    subject,
    message,
    date: new Date().toLocaleDateString("ar-EG"),
    status: "محفوظ محليًا"
  };

  tickets.unshift(ticket);

  try {
    saveTickets(tickets);
  } catch (error) {
    showToast("تعذر حفظ الطلب على هذا الجهاز.");
    return;
  }

  event.target.reset();

  document.getElementById("supportName").value = "نورهان نادر";

  renderTickets();

  showToast("تم تسجيل طلبك في النسخة التجريبية.");

  document.getElementById("ticketList").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

/* القائمة الجانبية */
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
renderFAQs();
renderTickets();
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
