// FormSubmit Configuration - No API keys needed!
// The form will automatically send emails to tauseefyusuf77@gmail.com

// Global variables
let uploadedFiles = {
    photo: null,
    cv: null,
    aktuResult: null
};

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.classList.add('fade-out');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);

    // Initialize particles
    initializeParticles();

    // Initialize form handlers
    initializeFormHandlers();

    // Initialize file upload handlers
    initializeFileUploads();

    // Initialize animations
    initializeAnimations();
});

// Initialize particles background
function initializeParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 80,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#ffffff"
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": false
                },
                "size": {
                    "value": 3,
                    "random": true
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#ffffff",
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 6,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "repulse"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                }
            },
            "retina_detect": true
        });
    }
}

// Initialize form handlers
function initializeFormHandlers() {
    const form = document.getElementById('registrationForm');
    
    // RE-ENABLE JavaScript form handling for testing (without file validation)
    form.addEventListener('submit', handleFormSubmission);

    // Add input animations
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });

        input.addEventListener('input', function() {
            validateField(this);
        });
    });
}

// Initialize file upload handlers
function initializeFileUploads() {
    const fileInputs = {
        photo: document.getElementById('photo'),
        cv: document.getElementById('cv'),
        aktuResult: document.getElementById('aktuResult')
    };

    Object.keys(fileInputs).forEach(key => {
        const input = fileInputs[key];
        const preview = document.getElementById(key + 'Preview');

        input.addEventListener('change', function(e) {
            handleFileUpload(e, key, preview);
        });
    });
}

// Handle file upload
function handleFileUpload(event, type, previewElement) {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        showNotification('File size should not exceed 5MB', 'error');
        event.target.value = '';
        return;
    }

    // Validate file type
    const allowedTypes = {
        photo: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'],
        cv: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
        aktuResult: ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png']
    };

    if (!allowedTypes[type].includes(file.type)) {
        showNotification(`Invalid file type for ${type}`, 'error');
        event.target.value = '';
        return;
    }

    // Store file
    uploadedFiles[type] = file;

    // Show preview
    previewElement.innerHTML = `
        <div class="file-info">
            <i class="fas fa-check-circle" style="color: #4caf50;"></i>
            <span>${file.name}</span>
            <small>(${formatFileSize(file.size)})</small>
        </div>
    `;

    // Add success animation
    previewElement.style.opacity = '0';
    setTimeout(() => {
        previewElement.style.opacity = '1';
        previewElement.style.transform = 'scale(1.05)';
        setTimeout(() => {
            previewElement.style.transform = 'scale(1)';
        }, 200);
    }, 100);
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Handle form submission - FormSubmit Version (FREE file uploads!)
function handleFormSubmission(event) {
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const spinner = submitBtn.querySelector('.loading-spinner-btn');

    // RE-ENABLE file validation since FormSubmit supports free file uploads
    if (!uploadedFiles.photo || !uploadedFiles.cv || !uploadedFiles.aktuResult) {
        event.preventDefault();
        showNotification('⚠️ Please upload all required files (Photo, CV, and AKTU Result)', 'error');
        return false;
    }

    // Show loading state
    btnText.style.display = 'none';
    spinner.style.display = 'block';
    submitBtn.disabled = true;

    console.log('📧 Submitting to FormSubmit (with FREE file uploads)...');
    console.log('📋 Form data prepared for:', event.target.fullName.value);
    console.log('📎 Files included:', {
        photo: uploadedFiles.photo.name,
        cv: uploadedFiles.cv.name,
        aktuResult: uploadedFiles.aktuResult.name
    });
    
    // Let form submit naturally to FormSubmit
    return true;
}

// Show success message
function showSuccessMessage(name, userId) {
    const form = document.getElementById('registrationForm');
    const successMessage = document.getElementById('successMessage');
    const registeredName = document.getElementById('registeredName');
    const userIdSpan = document.getElementById('userId');

    // Update success message
    registeredName.textContent = name;
    userIdSpan.textContent = userId;

    // Hide form and show success message
    form.classList.add('hidden');
    successMessage.classList.remove('hidden');

    // Add confetti effect
    createConfetti();

    // Auto-scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth' });
}

// Create confetti effect
function createConfetti() {
    const successMessage = document.getElementById('successMessage');
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.animation = `confettiFall ${2 + Math.random() * 3}s ease-out forwards`;
            
            successMessage.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 100);
    }
}

// Clear file previews
function clearFilePreviews() {
    const previews = ['photoPreview', 'cvPreview', 'aktuResultPreview'];
    previews.forEach(id => {
        document.getElementById(id).innerHTML = '';
    });
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let message = '';

    // Remove existing validation message
    const existingMessage = field.parentElement.querySelector('.validation-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            message = 'Please enter a valid email address';
        }
    }

    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[0-9+\-\s()]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            message = 'Please enter a valid phone number';
        }
    }

    // Show validation message
    if (!isValid && message) {
        const validationDiv = document.createElement('div');
        validationDiv.className = 'validation-message';
        validationDiv.style.cssText = `
            color: #f44336;
            font-size: 12px;
            margin-top: 5px;
            margin-left: 45px;
        `;
        validationDiv.textContent = message;
        field.parentElement.appendChild(validationDiv);
    }

    // Update field styling
    if (value) {
        field.style.borderColor = isValid ? '#4caf50' : '#f44336';
    } else {
        field.style.borderColor = '#e1e8ed';
    }

    return isValid;
}

// Initialize animations
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe form sections
    const formSections = document.querySelectorAll('.form-section');
    formSections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Add floating animation to shapes
function animateFloatingShapes() {
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const randomDelay = Math.random() * 2;
        const randomDuration = 4 + Math.random() * 4;
        shape.style.animationDelay = randomDelay + 's';
        shape.style.animationDuration = randomDuration + 's';
    });
}

// Initialize floating shapes animation
document.addEventListener('DOMContentLoaded', animateFloatingShapes);

// Add CSS for notification styles
const notificationStyles = `
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    .notification-content i {
        font-size: 1.2rem;
    }
    .validation-message {
        animation: fadeInUp 0.3s ease;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
