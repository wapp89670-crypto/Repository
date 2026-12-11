// ==========================================
// 1. إعدادات الاتصال بـ Supabase (تشتغل في كل الصفحات)
// ==========================================
const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'sb_publishable_oKXE8zrnKUH7xLCyle1sEw_F5WH5V9M';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// دالة مساعدة لجلب بيانات المستخدم المسجل حالياً
async function getCurrentUser() {
    const { data: { user } } = await db.auth.getUser();
    return user;
}

// دالة تسجيل الخروج (تشتغل من أي صفحة فيها زرار خروج)
async function logoutUser() {
    await db.auth.signOut();
    window.location.href = 'login.html'; // عدّلي الاسم لاسم صفحة الدخول عندك
}

// ==========================================
// 2. تشغيل كود كل صفحة تلقائياً عند فتحها
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
    const user = await getCurrentUser();

    // أ) لو إحنا في صفحة تسجيل الدخول أو إنشاء حساب
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const fullName = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;

            const { error } = await db.auth.signUp({
                email,
                password,
                options: { data: { full_name: fullName } }
            });

            if (error) return alert('خطأ: ' + error.message);
            alert('تم إنشاء الحساب بنجاح!');
            window.location.href = 'index.html';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            const { error } = await db.auth.signInWithPassword({ email, password });
            if (error) return alert('بيانات الدخول غير صحيحة: ' + error.message);
            window.location.href = 'index.html';
        });
    }

    // ب) لو إحنا في صفحة المجتمع / المنشورات
    const postForm = document.getElementById('post-form');
    const postsContainer = document.getElementById('posts-container');

    if (postForm && user) {
        postForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const content = document.getElementById('post-content').value;
            const category = document.getElementById('post-category')?.value || 'عام';

            const { error } = await db.from('posts').insert([
                { user_id: user.id, content, category }
            ]);

            if (error) return alert('حدث خطأ أثناء النشر');
            document.getElementById('post-content').value = '';
            loadPosts();
        });
    }

    if (postsContainer) {
        loadPosts();
    }

    // ج) لو إحنا في صفحة البروفايل
    const profileForm = document.getElementById('profile-form');
    if (profileForm && user) {
        loadProfile(user.id);
        profileForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const updates = {
                full_name: document.getElementById('prof-name').value,
                university: document.getElementById('prof-uni').value,
                college: document.getElementById('prof-college').value,
                major: document.getElementById('prof-major').value,
                bio: document.getElementById('prof-bio').value
            };
            const { error } = await db.from('profiles').update(updates).eq('id', user.id);
            if (!error) alert('تم حفظ التعديلات!');
        });
    }
});

// ==========================================
// 3. دوال جلب البيانات (المنشورات والبروفايل)
// ==========================================
async function loadPosts() {
    const container = document.getElementById('posts-container');
    const { data: posts, error } = await db
        .from('posts')
        .select('*, profiles(full_name, university, avatar_url)')
        .order('created_at', { ascending: false });

    if (error || !posts) return;

    container.innerHTML = posts.map(post => `
        <div class="post-card">
            <h4>${post.profiles?.full_name || 'طالب'} - <small>${post.category}</small></h4>
            <p>${post.content}</p>
        </div>
    `).join('');
}

async function loadProfile(userId) {
    const { data } = await db.from('profiles').select('*').eq('id', userId).single();
    if (data) {
        if (document.getElementById('prof-name')) document.getElementById('prof-name').value = data.full_name || '';
        if (document.getElementById('prof-uni')) document.getElementById('prof-uni').value = data.university || '';
        if (document.getElementById('prof-college')) document.getElementById('prof-college').value = data.college || '';
        if (document.getElementById('prof-major')) document.getElementById('prof-major').value = data.major || '';
        if (document.getElementById('prof-bio')) document.getElementById('prof-bio').value = data.bio || '';
    }
}
