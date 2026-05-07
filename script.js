document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    let username = document.getElementById('username').value.trim();
    let email = document.getElementById('email').value.trim();
    let password = document.getElementById('password').value.trim();
    let errorMessage = document.getElementById('error-message');

    errorMessage.innerText = ""; 
    
    if (username === "" || email === "" || password === "") {
        errorMessage.innerText = "تنبيه: يجب ملء جميع الحقول أولاً!";
        return;
    }
    
    if (!email.endsWith("@azhar.adu.eg") && !email.endsWith("@azhar.edu.eg")) {
        errorMessage.innerText = "تنبيه: الدخول مسموح فقط بالإيميل الجامعي لجامعة الأزهر!";
        return;
    }

    if (password.length < 8) {
        errorMessage.innerText = "تنبيه: كلمة المرور يجب أن تكون 8 أحرف أو أكثر!";
        return;
    }
    
    alert("مرحباً بك يا " + username + "! تم التحقق من إيميلك بنجاح. سيتم تحويلك الآن 🍿");
    
    sessionStorage.setItem("isVIP", "yes");

    window.location.href = "watch.html"; 
});