
const conversations = document.querySelectorAll(".conversation");
const chatBody = document.getElementById("chatBody");
const chatName = document.getElementById("chatName");
const chatAvatar = document.getElementById("chatAvatar");
const chatStatus = document.getElementById("chatStatus");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const chatSearch = document.getElementById("chatSearch");
const emptySearch = document.getElementById("emptySearch");
const toast = document.getElementById("toast");

let currentChat = "ahmed";

const chatMessages = {
  ahmed: [
    { text: "أهلاً نور! عاملة إيه؟ 😊", type: "received", time: "10:30 ص" },
    { text: "الحمد لله، كنت عايزة أسألك عن مصادر البرمجة.", type: "sent", time: "10:35 ص" },
    { text: "أكيد، عندي شوية مصادر مفيدة جداً.", type: "received", time: "10:40 ص" },
    { text: "تمام، هبعتلك المصادر دلوقتي.", type: "received", time: "10:42 ص" }
  ],
  sara: [
    { text: "إزيك يا نور؟ ❤️", type: "received", time: "أمس" },
    { text: "الحمد لله، أخبار الدراسة إيه؟", type: "sent", time: "أمس" },
    { text: "شكراً جداً على المساعدة ❤️", type: "received", time: "أمس" }
  ],
  programming: [
    { text: "أهلاً يا جماعة، مين بدأ مشروع JavaScript؟", type: "received", time: "9:10 ص" },
    { text: "أنا بدأت في الأساسيات.", type: "sent", time: "9:15 ص" }
  ],
  mariam: [
    { text: "أتمنى تكوني بخير.", type: "received", time: "الإثنين" },
    { text: "بالتوفيق في دراستك!", type: "received", time: "الإثنين" }
  ]
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function renderMessages() {
  chatBody.innerHTML = "";

  const messages = chatMessages[currentChat] || [];

  messages.forEach(message => {
    const wrapper = document.createElement("div");
    wrapper.className = `message ${message.type}`;

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";

    const text = document.createElement("span");
    text.textContent = message.text;

    const time = document.createElement("small");
    time.textContent = message.time + (message.type === "sent" ? " · ✓✓" : "");

    bubble.appendChild(text);
    bubble.appendChild(time);
    wrapper.appendChild(bubble);
    chatBody.appendChild(wrapper);
  });

  chatBody.scrollTop = chatBody.scrollHeight;
}

function openConversation(conversation) {
  conversations.forEach(item => item.classList.remove("active"));
  conversation.classList.add("active");

  currentChat = conversation.dataset.id;

  const name = conversation.dataset.name;
  const type = conversation.dataset.type;

  chatName.textContent = name;
  chatAvatar.textContent = type === "group" ? "⌘" : name.charAt(0);

  chatAvatar.className = "avatar " +
    (type === "group" ? "teal" : conversation.querySelector(".avatar").classList[1]);

  chatStatus.innerHTML = type === "group"
    ? "مجموعة طلابية"
    : '<span class="online-dot"></span> متصل الآن';

  // تصفير عداد الرسائل غير المقروءة
  conversation.dataset.unread = "0";
  conversation.querySelector(".unread-badge").textContent = "";

  renderMessages();
}

conversations.forEach(conversation => {
  conversation.addEventListener("click", () => {
    openConversation(conversation);
  });
});

// إرسال رسالة تجريبية
messageForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const text = messageInput.value.trim();

  if (!text) {
    showToast("اكتبي رسالة أولاً.");
    return;
  }

  if (!chatMessages[currentChat]) {
    chatMessages[currentChat] = [];
  }

  const now = new Date();
  const time = now.toLocaleTimeString("ar-EG", {
    hour: "2-digit",
    minute: "2-digit"
  });

  chatMessages[currentChat].push({
    text: text,
    type: "sent",
    time: time
  });

  renderMessages();
  messageInput.value = "";

  // تحديث معاينة آخر رسالة في القائمة
  const activeConversation = document.querySelector(
    `.conversation[data-id="${currentChat}"]`
  );

  if (activeConversation) {
    activeConversation.querySelector(".conversation-info > p").textContent = text;
  }
});

// البحث في المحادثات
chatSearch.addEventListener("input", function() {
  const query = this.value.trim().toLowerCase();
  let visibleCount = 0;

  conversations.forEach(conversation => {
    const name = conversation.dataset.name.toLowerCase();
    const preview = conversation.querySelector(".conversation-info > p").textContent.toLowerCase();

    const match = name.includes(query) || preview.includes(query);

    conversation.style.display = match ? "flex" : "none";

    if (match) visibleCount++;
  });

  emptySearch.hidden = visibleCount !== 0;
});

// تصفية المحادثات
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", function() {
    document.querySelectorAll(".filter").forEach(item => {
      item.classList.remove("active");
    });

    this.classList.add("active");

    const filter = this.dataset.filter;

    conversations.forEach(conversation => {
      const unread = Number(conversation.dataset.unread);
      const type = conversation.dataset.type;

      let visible = true;

      if (filter === "unread") visible = unread > 0;
      if (filter === "groups") visible = type === "group";

      conversation.style.display = visible ? "flex" : "none";
    });

    const visibleCount = [...conversations].filter(
      item => item.style.display !== "none"
    ).length;

    emptySearch.hidden = visibleCount !== 0;
    if (visibleCount === 0) {
      emptySearch.textContent = "لا توجد محادثات في هذا القسم.";
    }
  });
});

// زر محادثة جديدة
document.getElementById("newChatBtn").addEventListener("click", () => {
  showToast("ميزة بدء محادثة جديدة سيتم ربطها بقاعدة بيانات الطلاب.");
});

// زر الإيموجي
const emojiPanel = document.getElementById("emojiPanel");

document.getElementById("emojiBtn").addEventListener("click", () => {
  emojiPanel.hidden = !emojiPanel.hidden;
});

emojiPanel.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    messageInput.value += button.textContent;
    messageInput.focus();
    emojiPanel.hidden = true;
  });
});

// إرفاق ملف
document.getElementById("attachBtn").addEventListener("click", () => {
  document.getElementById("fileInput").click();
});

document.getElementById("fileInput").addEventListener("change", function() {
  if (this.files.length) {
    showToast("تم اختيار الملف: " + this.files[0].name);
  }
});

// أزرار أدوات المحادثة
document.getElementById("insideSearchBtn").addEventListener("click", () => {
  showToast("البحث داخل الرسائل سيتم تفعيله لاحقاً.");
});

document.getElementById("infoBtn").addEventListener("click", () => {
  showToast("معلومات المحادثة: " + chatName.textContent);
});

document.getElementById("moreBtn").addEventListener("click", () => {
  showToast("خيارات المحادثة ستضاف في المرحلة التالية.");
});

// بدء الصفحة
renderMessages();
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
