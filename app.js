
// ==========================================
// ASPIRE NATION - Authentication System
// ==========================================

// 1. Supabase Connection
const SUPABASE_URL = 'https://bkzzbivhartubfijsoqr.supabase.co';

const SUPABASE_KEY = 'sb_publishable_oKXE8zrnKUH7xLCyle1sEw_F5WH5V9M';

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ==========================================
// 2. Helper Functions
// ==========================================

function showMessage(element, message, success = false) {
    if (!element) return;

    element.textContent = message;
    element.style.color = success ? '#51cf66' : '#ff6b6b';
}

function getElement(id) {
    return document.getElementById(id);
}

// ==========================================
// 3. Password Visibility
// ==========================================

function setupPasswordButtons() {
    document.querySelectorAll('.show-password').forEach(button => {
        button.addEventListener('click', () => {
            const input = getElement(button.dataset.target);

            if (!input) return;

            input.type = input.type === 'password'
                ? 'text'
                : 'password';

            button.textContent =
                input.type === 'password' ? 'إظهار' : 'إخفاء';
        });
    });

    const toggle = getElement('togglePassword');
    const password = getElement('password');

    if (toggle && password) {
        toggle.addEventListener('click', () => {
            password.type =
                password.type === 'password' ? 'text' : 'password';

            toggle.textContent =
                password.type === 'password' ? 'إظهار' : 'إخفاء';
        });
    }
}

// ==========================================
// 4. Create New Account
// ==========================================

async function registerUser(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const message = getElement('message');

    const fullName = getElement('fullName').value.trim();
    const email = getElement('email').value.trim();
    const university = getElement('university').value.trim();
    const faculty = getElement('faculty').value.trim();
    const year = getElement('year').value;
    const password = getElement('password').value;
    const confirmPassword = getElement('confirmPassword').value;
    const agree = getElement('agree');

    if (
        !fullName || !email || !university ||
        !faculty || !year || !password
    ) {
        showMessage(message, 'من فضلك أكمل جميع البيانات.');
        return;
    }

    if (password.length < 8) {
        showMessage(message, 'كلمة المرور يجب ألا تقل عن 8 أحرف.');
        return;
    }

    if (password !== confirmPassword) {
        showMessage(message, 'كلمتا المرور غير متطابقتين.');
        return;
    }

    if (!agree.checked) {
        showMessage(message, 'يجب الموافقة على الشروط أولاً.');
        return;
    }

    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    button.textContent = 'جارٍ إنشاء الحساب...';

    try {
        const { data, error } = await db.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                    university: university,
                    faculty: faculty,
                    study_year: year
                }
            }
        });

        if (error) throw error;

        if (data.session) {
            showMessage(message, 'تم إنشاء الحساب بنجاح!', true);

            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            showMessage(
                message,
                'تم إنشاء الحساب. افتح بريدك الإلكتروني وأكد حسابك أولاً.',
                true
            );
            button.disabled = false;
            button.textContent = 'إنشاء حسابي الآن ←';
        }

    } catch (error) {
        showMessage(message, 'تعذر إنشاء الحساب: ' + error.message);
        button.disabled = false;
        button.textContent = 'إنشاء حسابي الآن ←';
    }
}

// ==========================================
// 5. Login
// ==========================================

async function loginUser(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const message = getElement('message');

    const email = getElement('email').value.trim();
    const password = getElement('password').value;

    if (!email || !password) {
        showMessage(message, 'أدخل البريد الإلكتروني وكلمة المرور.');
        return;
    }

    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    button.textContent = 'جارٍ تسجيل الدخول...';

    try {
        const { data, error } = await db.auth.signInWithPassword({
            email,
            password
        });

        if (error) throw error;

        if (!data.session) {
            throw new Error('لم يتم إنشاء جلسة دخول.');
        }

        window.location.href = 'dashboard.html';

    } catch (error) {
        showMessage(message, 'تعذر تسجيل الدخول: ' + error.message);
        button.disabled = false;
        button.textContent = 'تسجيل الدخول ←';
    }
}

// ==========================================
// 6. Logout
// ==========================================

async function logoutUser() {
    const { error } = await db.auth.signOut();

    if (error) {
        alert('تعذر تسجيل الخروج: ' + error.message);
        return;
    }

    window.location.href = 'login.html';
}

// ==========================================
// 7. Password Recovery
// ==========================================

function openResetModal() {
    const modal = getElement('resetModal');

    if (!modal) return;

    modal.style.display = 'flex';
    getElement('stepEmail').style.display = 'block';
    getElement('stepNewPass').style.display = 'none';

    getElement('modalMessage').textContent = '';
    getElement('modalDesc').textContent =
        'أدخل بريدك الإلكتروني لإرسال رابط استعادة كلمة المرور.';
}

async function sendResetEmail() {
    const email = getElement('resetEmail').value.trim();
    const message = getElement('modalMessage');

    if (!email) {
        showMessage(message, 'أدخل بريدك الإلكتروني.');
        return;
    }

    try {
        const redirectUrl = new URL(
            'login.html',
            window.location.href
        ).href;

        const { error } = await db.auth.resetPasswordForEmail(email, {
            redirectTo: redirectUrl
        });

        if (error) throw error;

        showMessage(
            message,
            'إذا كان الحساب موجودًا، ستصلك رسالة لاستعادة كلمة المرور. افحص بريدك.',
            true
        );

    } catch (error) {
        showMessage(message, 'تعذر إرسال الرابط: ' + error.message);
    }
}

async function saveNewPassword() {
    const password = getElement('newPass').value;
    const confirm = getElement('confirmNewPass').value;
    const message = getElement('modalMessage');

    if (password.length < 8) {
        showMessage(message, 'كلمة المرور يجب ألا تقل عن 8 أحرف.');
        return;
    }

    if (password !== confirm) {
        showMessage(message, 'كلمتا المرور غير متطابقتين.');
        return;
    }

    try {
        const { error } = await db.auth.updateUser({
            password: password
        });

        if (error) throw error;

        showMessage(message, 'تم تحديث كلمة المرور بنجاح!', true);

        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1200);

    } catch (error) {
        showMessage(message, 'تعذر تحديث كلمة المرور: ' + error.message);
    }
}

// ==========================================
// 8. Start Application
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    if (!window.supabase) {
        alert('مكتبة Supabase لم يتم تحميلها. تحقق من رابط المكتبة.');
        return;
    }

    setupPasswordButtons();

    const page = window.location.pathname.toLowerCase();

    const registerForm = getElement('registerForm');
    const loginForm = getElement('loginForm');

    if (registerForm) {
        registerForm.addEventListener('submit', registerUser);
    }

    if (loginForm) {
        loginForm.addEventListener('submit', loginUser);
    }

    const verifyButton = getElement('verifyEmailBtn');
    const saveButton = getElement('savePassBtn');

    if (verifyButton) {
        verifyButton.addEventListener('click', sendResetEmail);
    }

    if (saveButton) {
        saveButton.addEventListener('click', saveNewPassword);
    }

    // Detect password recovery link
    db.auth.onAuthStateChange((event) => {
        if (event === 'PASSWORD_RECOVERY') {
            const modal = getElement('resetModal');

            if (modal) {
                modal.style.display = 'flex';
                getElement('stepEmail').style.display = 'none';
                getElement('stepNewPass').style.display = 'block';
                getElement('modalDesc').textContent =
                    'أنشئ كلمة المرور الجديدة.';
                getElement('modalMessage').textContent = '';
            }
        }
    });

});
