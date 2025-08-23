document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const watchingText = document.getElementById('watching-text');
    const signupToggle = document.getElementById('signup-toggle');

    // Daxilolma forması göndəriləndə
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Səhifənin yenilənməsinin qarşısını al
        console.log("Daxilolma forması göndərildi!");
        watchingText.classList.add('show'); // "Mən İzliyirəm" mətnini göstər
    });

    // Qeydiyyatdan keç linkinə kliklədikdə (hazırda sadəcə konsola yazır)
    signupToggle.addEventListener('click', (event) => {
        event.preventDefault(); // Səhifənin yenilənməsinin qarşısını al
        console.log("Qeydiyyatdan Keç linkinə klikləndi!");
        // Burada qeydiyyat formasına yönləndirmə və ya modal açma məntiqini əlavə edə bilərsiniz.
        // Məsələn: window.location.href = 'signup.html';
    });
});