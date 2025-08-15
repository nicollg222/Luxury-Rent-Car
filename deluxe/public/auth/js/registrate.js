// JavaScript completamente renovado para la página de Registro - Luxury

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const form = document.getElementById('registerForm');
    const submitBtn = document.getElementById('submitBtn');
    const termsModal = document.getElementById('termsModal');
    const termsLink = document.getElementById('termsLink');
    const modalClose = document.getElementById('modalClose');
    const acceptTerms = document.getElementById('acceptTerms');
    const termsCheckbox = document.getElementById('terms');
    
    // Elementos de contraseña
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const passwordToggle = document.getElementById('passwordToggle');
    const confirmPasswordToggle = document.getElementById('confirmPasswordToggle');
    const passwordStrength = document.getElementById('passwordStrength');
    const passwordMatch = document.getElementById('passwordMatch');
    
    // Elementos de validación
    const fullnameInput = document.getElementById('fullname');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    
    // Estado del formulario
    let isFormValid = false;
    let termsAccepted = false;
    
    // Inicialización
    init();
    
    function init() {
        setupEventListeners();
        setupPasswordToggles();
        setupRealTimeValidation();
        setupModal();
        setupAnimations();
    }
    
    function setupEventListeners() {
        // Envío del formulario
        form.addEventListener('submit', handleFormSubmit);
        
        // Validación en tiempo real
        [fullnameInput, emailInput, phoneInput, passwordInput, confirmPasswordInput].forEach(input => {
            input.addEventListener('input', validateField);
            input.addEventListener('blur', validateField);
            input.addEventListener('focus', handleInputFocus);
        });
        
        // Validación de términos
        termsCheckbox.addEventListener('change', validateTerms);
        
        // Validación de contraseñas
        passwordInput.addEventListener('input', validatePassword);
        confirmPasswordInput.addEventListener('input', validatePasswordMatch);
    }
    
    function setupPasswordToggles() {
        // Toggle para contraseña principal
        passwordToggle.addEventListener('click', function() {
            togglePasswordVisibility(passwordInput, passwordToggle);
        });
        
        // Toggle para confirmar contraseña
        confirmPasswordToggle.addEventListener('click', function() {
            togglePasswordVisibility(confirmPasswordInput, confirmPasswordToggle);
        });
    }
    
    function setupRealTimeValidation() {
        // Validación inicial
        validateAllFields();
    }
    
    function setupModal() {
        // Abrir modal
        termsLink.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
        
        // Cerrar modal
        modalClose.addEventListener('click', closeModal);
        acceptTerms.addEventListener('click', acceptTermsAndClose);
        
        // Cerrar modal al hacer click fuera
        termsModal.addEventListener('click', function(e) {
            if (e.target === termsModal) {
                closeModal();
            }
        });
        
        // Cerrar modal con ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && termsModal.classList.contains('show')) {
                closeModal();
            }
        });
    }
    
    function setupAnimations() {
        // Animación de entrada para los elementos
        const animatedElements = document.querySelectorAll('.benefit-item, .stat-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });
    }
    
    function handleInputFocus(e) {
        const input = e.target;
        const wrapper = input.closest('.input-wrapper');
        
        // Efecto de brillo en el input
        wrapper.style.transform = 'scale(1.02)';
        wrapper.style.boxShadow = '0 0 30px rgba(255, 215, 0, 0.2)';
        
        // Animación de la línea
        const line = wrapper.querySelector('.input-line');
        if (line) {
            line.style.width = '100%';
        }
    }
    
    function togglePasswordVisibility(input, toggle) {
        if (input.type === 'password') {
            input.type = 'text';
            toggle.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
            toggle.style.color = '#FFA500';
        } else {
            input.type = 'password';
            toggle.innerHTML = '<i class="fa-solid fa-eye"></i>';
            toggle.style.color = '#FFD700';
        }
        
        // Efecto de animación
        toggle.style.transform = 'scale(1.2)';
        setTimeout(() => {
            toggle.style.transform = 'scale(1)';
        }, 200);
    }
    
    function validateField(e) {
        const input = e.target;
        const fieldName = input.name;
        const errorElement = document.getElementById(`${fieldName}-error`);
        const wrapper = input.closest('.input-wrapper');
        
        let isValid = true;
        let errorMessage = '';
        
        // Validación específica por campo
        switch (fieldName) {
            case 'fullname':
                if (input.value.length < 3) {
                    isValid = false;
                    errorMessage = 'El nombre debe tener al menos 3 caracteres';
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    isValid = false;
                    errorMessage = 'Ingresa un email válido';
                }
                break;
                
            case 'phone':
                const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
                if (!phoneRegex.test(input.value)) {
                    isValid = false;
                    errorMessage = 'Ingresa un teléfono válido';
                }
                break;
        }
        
        // Mostrar/ocultar error
        if (!isValid) {
            showError(errorElement, errorMessage);
            wrapper.classList.add('error');
            wrapper.style.borderColor = '#F44336';
            wrapper.style.boxShadow = '0 0 20px rgba(244, 67, 54, 0.3)';
        } else {
            hideError(errorElement);
            wrapper.classList.remove('error');
            wrapper.style.borderColor = 'rgba(76, 175, 80, 0.5)';
            wrapper.style.boxShadow = '0 0 20px rgba(76, 175, 80, 0.2)';
        }
        
        return isValid;
    }
    
    function validatePassword() {
        const password = passwordInput.value;
        const strength = calculatePasswordStrength(password);
        const wrapper = passwordInput.closest('.input-wrapper');
        
        // Mostrar fortaleza de contraseña
        passwordStrength.textContent = `Fortaleza: ${strength.label}`;
        passwordStrength.className = `password-strength ${strength.class}`;
        
        // Validar longitud mínima
        if (password.length < 8) {
            showError(document.getElementById('password-error'), 'La contraseña debe tener al menos 8 caracteres');
            wrapper.classList.add('error');
            wrapper.style.borderColor = '#F44336';
            return false;
        } else {
            hideError(document.getElementById('password-error'));
            wrapper.classList.remove('error');
            wrapper.style.borderColor = 'rgba(76, 175, 80, 0.5)';
        }
        
        // Validar coincidencia si ya hay confirmación
        if (confirmPasswordInput.value) {
            validatePasswordMatch();
        }
        
        return true;
    }
    
    function validatePasswordMatch() {
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const wrapper = confirmPasswordInput.closest('.input-wrapper');
        
        if (confirmPassword && password !== confirmPassword) {
            passwordMatch.innerHTML = '<i class="fa-solid fa-times"></i> Las contraseñas no coinciden';
            passwordMatch.className = 'password-match invalid';
            wrapper.classList.add('error');
            wrapper.style.borderColor = '#F44336';
            return false;
        } else if (confirmPassword && password === confirmPassword) {
            passwordMatch.innerHTML = '<i class="fa-solid fa-check"></i> Las contraseñas coinciden';
            passwordMatch.className = 'password-match valid';
            wrapper.classList.remove('error');
            wrapper.style.borderColor = 'rgba(76, 175, 80, 0.5)';
            return true;
        }
        
        return true;
    }
    
    function validateTerms() {
        termsAccepted = termsCheckbox.checked;
        updateSubmitButton();
        return termsAccepted;
    }
    
    function calculatePasswordStrength(password) {
        let score = 0;
        
        // Longitud
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        
        // Caracteres especiales
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        if (score <= 2) return { label: 'Débil', class: 'weak' };
        if (score <= 4) return { label: 'Media', class: 'medium' };
        return { label: 'Fuerte', class: 'strong' };
    }
    
    function validateAllFields() {
        const fields = [
            { input: fullnameInput, name: 'fullname' },
            { input: emailInput, name: 'email' },
            { input: phoneInput, name: 'phone' },
            { input: passwordInput, name: 'password' },
            { input: confirmPasswordInput, name: 'confirm-password' }
        ];
        
        let allValid = true;
        
        fields.forEach(field => {
            if (!validateField({ target: field.input })) {
                allValid = false;
            }
        });
        
        if (!validatePassword()) allValid = false;
        if (!validatePasswordMatch()) allValid = false;
        if (!validateTerms()) allValid = false;
        
        isFormValid = allValid;
        updateSubmitButton();
        
        return allValid;
    }
    
    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
        
        // Animación de shake para el error
        const wrapper = errorElement.closest('.input-group').querySelector('.input-wrapper');
        wrapper.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            wrapper.style.animation = '';
        }, 500);
    }
    
    function hideError(errorElement) {
        errorElement.classList.remove('show');
    }
    
    function updateSubmitButton() {
        submitBtn.disabled = !isFormValid;
        
        if (isFormValid) {
            submitBtn.style.background = 'var(--gradient-primary)';
            submitBtn.style.transform = 'scale(1)';
        } else {
            submitBtn.style.background = 'rgba(255, 215, 0, 0.3)';
            submitBtn.style.transform = 'scale(0.98)';
        }
    }
    
    function openModal() {
        termsModal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Animación de entrada
        const modalContainer = termsModal.querySelector('.modal-container');
        modalContainer.style.transform = 'scale(0.8)';
        modalContainer.style.opacity = '0';
        
        setTimeout(() => {
            modalContainer.style.transform = 'scale(1)';
            modalContainer.style.opacity = '1';
        }, 100);
    }
    
    function closeModal() {
        const modalContainer = termsModal.querySelector('.modal-container');
        modalContainer.style.transform = 'scale(0.8)';
        modalContainer.style.opacity = '0';
        
        setTimeout(() => {
            termsModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }, 200);
    }
    
    function acceptTermsAndClose() {
        termsCheckbox.checked = true;
        validateTerms();
        closeModal();
        
        // Mostrar confirmación
        showNotification('Términos aceptados correctamente', 'success');
        
        // Efecto visual en el checkbox
        const checkbox = termsCheckbox.nextElementSibling;
        checkbox.style.transform = 'scale(1.2)';
        setTimeout(() => {
            checkbox.style.transform = 'scale(1)';
        }, 200);
    }
    
    function showNotification(message, type = 'success') {
        const notificationsContainer = document.getElementById('notificationsContainer');
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fa-solid fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
            <span>${message}</span>
        `;
        
        notificationsContainer.appendChild(notification);
        
        // Mostrar y ocultar automáticamente
        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
    
    async function handleFormSubmit(e) {
        e.preventDefault();
        
        if (!validateAllFields()) {
            showNotification('Por favor, corrige los errores en el formulario', 'error');
            return;
        }
        
        // Mostrar estado de carga
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        try {
            // Simular envío al servidor
            await simulateServerRequest();
            
            // Éxito
            form.classList.add('success');
            showNotification('¡Cuenta creada exitosamente! Redirigiendo...', 'success');
            
            // Cambiar botón a estado de éxito
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('success');
            
            // Redirigir después de 3 segundos
            setTimeout(() => {
                window.location.href = '../index.html';
            }, 3000);
            
        } catch (error) {
            // Error
            showNotification('Error al crear la cuenta. Intenta nuevamente.', 'error');
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    }
    
    function simulateServerRequest() {
        return new Promise((resolve, reject) => {
            // Simular delay de red
            setTimeout(() => {
                // Simular éxito (95% de probabilidad)
                if (Math.random() > 0.05) {
                    resolve();
                } else {
                    reject(new Error('Error de servidor'));
                }
            }, 2500);
        });
    }
    
    // Estilos CSS dinámicos para animaciones adicionales
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        .input-wrapper.error {
            animation: shake 0.5s ease-in-out;
        }
        
        .submit-btn.loading .btn-content {
            display: none;
        }
        
        .submit-btn.loading .btn-loading {
            display: flex;
        }
        
        .submit-btn.success .btn-content,
        .submit-btn.success .btn-loading {
            display: none;
        }
        
        .submit-btn.success .btn-success {
            display: flex;
        }
        
        .benefit-item:hover .benefit-icon {
            transform: scale(1.1) rotate(5deg);
        }
        
        .stat-item:hover .stat-number {
            transform: scale(1.1);
            color: #FFA500;
        }
        
        .input-wrapper:focus-within {
            transform: scale(1.02);
        }
        
        .input-wrapper input:focus + label {
            animation: labelFloat 0.3s ease-out;
        }
        
        @keyframes labelFloat {
            0% { transform: translateY(-50%); }
            100% { transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
    
    // Efectos de hover para elementos interactivos
    document.querySelectorAll('.checkbox-wrapper').forEach(wrapper => {
        wrapper.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        wrapper.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // Efecto de partículas en el fondo
    function createParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = 'rgba(255, 215, 0, 0.6)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '-1';
        
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = window.innerHeight + 'px';
        
        document.body.appendChild(particle);
        
        const animation = particle.animate([
            { transform: 'translateY(0px)', opacity: 1 },
            { transform: `translateY(-${window.innerHeight + 100}px)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'linear'
        });
        
        animation.onfinish = () => particle.remove();
    }
    
    // Crear partículas cada 2 segundos
    setInterval(createParticle, 2000);
});
