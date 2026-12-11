// ==========================================
// 1. الاتصال بـ Supabase (أسباير نيشن)
// ==========================================
const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'sb_publishable_oKXE8zrnKUH7xLCyle1sEw_F5WH5V9M';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ==========================================
// 2. تشغيل كل صفحة تلقائياً
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
    const page = window.location.pathname.toLowerCase();

    // أ) صفحة إنشاء حساب جديد (register.html)
    if (page.includes('register')) {
        const form = document.querySelector('form');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const nameInput = form.querySelector('input[type="text"]');
                const emailInput = form.querySelector('input[type="email"]');
                const passInput = form.querySelector('input[type="password"]');

                const fullName = nameInput ? nameInput.value.trim() : 'طالب جديد';
                const email = emailInput ? emailInput.value.trim() : '';
                const password = passInput ? passInput.value : '';

                const { data, error } = await db.auth.signUp({
                    email: email,
                    password: password,
                    options: { data: { full_name: fullName } }
                });

                if (error) {
                    alert('خطأ في التسجيل: ' + error.message);
                } else {
                    alert('تم إنشاء الحساب بنجاح!');
                    window.location.href = 'dashboard.html';
                }
            });
        }
    }

    // ب) صفحة تسجيل الدخول (login.html)
    if (page.includes('login')) {
        const form = document.querySelector('form');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const emailInput = form.querySelector('input[type="email"]');
                const passInput = form.querySelector('input[type="password"]');

                const email = emailInput ? emailInput.value.trim() : '';
                const password = passInput ? passInput.value : '';

                const { data, error } = await db.auth.signInWithPassword({
                    email: email,
                    password: password
                });

                if (error) {
                    alert('خطأ في الدخول: ' + error.message);
                } else {
                    window.location.href = 'dashboard.html';
                }
            });
        }
    }
});

// دالة تسجيل الخروج
async function logoutUser() {
    await db.auth.signOut();
    window.location.href = 'login.html';
}
