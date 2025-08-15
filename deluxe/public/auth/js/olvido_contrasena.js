// JavaScript completamente renovado para la página de Recuperación de Contraseña - Luxury

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const form = document.getElementById('recoveryForm');
    const submitBtn = document.getElementById('submitBtn');
    const emailInput = document.getElementById('email');
    const confirmationModal = document.getElementById('confirmationModal');
    const modalClose = document.getElementById('modalClose');
    const closeModal = document.getElementById('closeModal');
    
    // Estado del formulario
    let isFormValid = false;
    
    // Inicialización
    init();
    
    function init() {
        setupEventListeners();
        setupRealTimeValidation();
        setupAnimations();
        setupSecurityFeatures();
    }
    
    function setupEventListeners() {
        // Envío del formulario
        form.addEventListener('submit', handleFormSubmit);
        
        // Validación en tiempo real
        emailInput.addEventListener('input', validateEmail);
        emailInput.addEventListener('blur', validateEmail);
        emailInput.addEventListener('focus', handleInputFocus);
        
        // Modal
        modalClose.addEventListener('click', closeConfirmationModal);
        closeModal.addEventListener('click', closeConfirmationModal);
        
        // Cerrar modal al hacer click fuera
        confirmationModal.addEventListener('click', function(e) {
            if (e.target === confirmationModal) {
                closeConfirmationModal();
            }
        });
        
        // Cerrar modal con ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && confirmationModal.classList.contains('show')) {
                closeConfirmationModal();
            }
        });
    }
    
    function setupRealTimeValidation() {
        // Validación inicial
        validateEmail();
    }
    
    function setupAnimations() {
        // Animación de entrada para los elementos
        const animatedElements = document.querySelectorAll('.step-item, .feature-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, index * 150);
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateX(-30px)';
            el.style.transition = 'all 0.8s ease';
            observer.observe(el);
        });
        
        // Animación de los pasos
        animateSteps();
    }
    
    function setupSecurityFeatures() {
        // Efectos de seguridad en el fondo
        createSecurityParticles();
        
        // Animación de características de seguridad
        const features = document.querySelectorAll('.feature-item');
        features.forEach((feature, index) => {
            feature.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.05)';
                this.style.boxShadow = '0 10px 25px rgba(255, 215, 0, 0.3)';
            });
            
            feature.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = 'none';
            });
        });
    }
    
    function animateSteps() {
        const steps = document.querySelectorAll('.step-item');
        steps.forEach((step, index) => {
            step.addEventListener('mouseenter', function() {
                // Resaltar el paso actual
                this.style.borderColor = 'var(--primary-color)';
                this.style.boxShadow = '0 0 30px rgba(255, 215, 0, 0.4)';
                
                // Animar el número del paso
                const stepNumber = this.querySelector('.step-number');
                stepNumber.style.transform = 'scale(1.2) rotate(360deg)';
                stepNumber.style.background = 'var(--gradient-primary)';
                
                // Animar el icono
                const stepIcon = this.querySelector('.step-icon');
                stepIcon.style.transform = 'scale(1.1) rotate(5deg)';
            });
            
            step.addEventListener('mouseleave', function() {
                this.style.borderColor = 'var(--border-color)';
                this.style.boxShadow = 'none';
                
                const stepNumber = this.querySelector('.step-number');
                stepNumber.style.transform = 'scale(1) rotate(0deg)';
                stepNumber.style.background = 'var(--gradient-primary)';
                
                const stepIcon = this.querySelector('.step-icon');
                stepIcon.style.transform = 'scale(1) rotate(0deg)';
            });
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
        
        // Efecto de partículas en el input
        createInputParticles(wrapper);
    }
    
    function validateEmail() {
        const email = emailInput.value;
        const errorElement = document.getElementById('email-error');
        const wrapper = emailInput.closest('.input-wrapper');
        
        let isValid = true;
        let errorMessage = '';
        
        // Validación de email
        if (!email) {
            isValid = false;
            errorMessage = 'El correo electrónico es requerido';
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                isValid = false;
                errorMessage = 'Ingresa un email válido';
            }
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
        
        isFormValid = isValid;
        updateSubmitButton();
        return isValid;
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
    
    async function handleFormSubmit(e) {
        e.preventDefault();
        
        if (!validateEmail()) {
            showNotification('Por favor, ingresa un email válido', 'error');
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
            showNotification('¡Instrucciones enviadas exitosamente!', 'success');
            
            // Cambiar botón a estado de éxito
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('success');
            
            // Mostrar modal de confirmación
            setTimeout(() => {
                showConfirmationModal();
            }, 1000);
            
        } catch (error) {
            // Error
            showNotification('Error al enviar las instrucciones. Intenta nuevamente.', 'error');
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    }
    
    function simulateServerRequest() {
        return new Promise((resolve, reject) => {
            // Simular delay de red
            setTimeout(() => {
                // Simular éxito (98% de probabilidad)
                if (Math.random() > 0.02) {
                    resolve();
                } else {
                    reject(new Error('Error de servidor'));
                }
            }, 2000);
        });
    }
    
    function showConfirmationModal() {
        // Actualizar email en el modal
        const sentEmailSpan = document.getElementById('sentEmail');
        sentEmailSpan.textContent = emailInput.value;
        
        // Mostrar modal
        confirmationModal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Animación de entrada
        const modalContainer = confirmationModal.querySelector('.modal-container');
        modalContainer.style.transform = 'scale(0.8)';
        modalContainer.style.opacity = '0';
        
        setTimeout(() => {
            modalContainer.style.transform = 'scale(1)';
            modalContainer.style.opacity = '1';
        }, 100);
        
        // Efecto de confeti virtual
        createConfetti();
    }
    
    function closeConfirmationModal() {
        const modalContainer = confirmationModal.querySelector('.modal-container');
        modalContainer.style.transform = 'scale(0.8)';
        modalContainer.style.opacity = '0';
        
        setTimeout(() => {
            confirmationModal.classList.remove('show');
            document.body.style.overflow = 'auto';
            
            // Redirigir después de cerrar el modal
            setTimeout(() => {
                window.location.href = '../index.html';
            }, 500);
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
    
    function createSecurityParticles() {
        // Crear partículas de seguridad en el fondo con colores dorados
        setInterval(() => {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '3px';
            particle.style.height = '3px';
            particle.style.background = 'rgba(255, 215, 0, 0.6)';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '-1';
            
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = window.innerHeight + 'px';
            
            document.body.appendChild(particle);
            
            const animation = particle.animate([
                { transform: 'translateY(0px) scale(1)', opacity: 1 },
                { transform: `translateY(-${window.innerHeight + 100}px) scale(0)`, opacity: 0 }
            ], {
                duration: Math.random() * 4000 + 3000,
                easing: 'linear'
            });
            
            animation.onfinish = () => particle.remove();
        }, 3000);
    }
    
    function createInputParticles(wrapper) {
        // Crear partículas cuando se enfoca el input con colores dorados
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '2px';
            particle.style.height = '2px';
            particle.style.background = 'rgba(255, 215, 0, 0.8)';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '10';
            
            const rect = wrapper.getBoundingClientRect();
            particle.style.left = (rect.width / 2) + 'px';
            particle.style.top = (rect.height / 2) + 'px';
            
            wrapper.appendChild(particle);
            
            const angle = (i / 5) * Math.PI * 2;
            const distance = 30;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            const animation = particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${endX}px, ${endY}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1000,
                easing: 'ease-out'
            });
            
            animation.onfinish = () => particle.remove();
        }
    }
    
    function createConfetti() {
        // Crear confeti virtual para celebrar el éxito con colores dorados
        const colors = ['#FFD700', '#FFA500', '#FF6B35', '#FFD700', '#FFA500'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '8px';
            confetti.style.height = '8px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '2px';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '3001';
            
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            
            document.body.appendChild(confetti);
            
            const animation = confetti.animate([
                { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            animation.onfinish = () => confetti.remove();
        }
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
        
        .step-item:hover .step-icon {
            transform: scale(1.1) rotate(5deg);
        }
        
        .step-item:hover .step-number {
            transform: scale(1.2) rotate(360deg);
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
        
        .feature-item:hover i {
            animation: featurePulse 0.6s ease-in-out;
        }
        
        @keyframes featurePulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
        }
    `;
    document.head.appendChild(style);
    
    // Efectos de hover para elementos interactivos
    document.querySelectorAll('.step-item').forEach(step => {
        step.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.02)';
        });
        
        step.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });
    
    // Efecto de typing en el título
    const title = document.querySelector('.form-header h1');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '2px solid var(--primary-color)';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                title.style.borderRight = 'none';
            }
        };
        
        setTimeout(typeWriter, 500);
    }
});
