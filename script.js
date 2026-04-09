// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 100) {
        nav.style.paddingTop = '0.75rem';
        nav.style.paddingBottom = '0.75rem';
        nav.style.borderBottom = '1px solid rgba(0, 255, 204, 0.3)';
    } else {
        nav.style.paddingTop = '1rem';
        nav.style.paddingBottom = '1rem';
        nav.style.borderBottom = '1px solid rgba(0, 255, 204, 0.2)';
    }
});

// 滚动动画
function handleScrollAnimation() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.8) {
            element.classList.add('visible');
        }
    });
}

// 技能卡片悬停效果
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-20px) scale(1.02)';
        this.style.borderColor = 'var(--primary)';
        this.style.boxShadow = '0 20px 40px rgba(0, 255, 204, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.borderColor = 'rgba(0, 255, 204, 0.1)';
        this.style.boxShadow = 'none';
    });
});

// 项目卡片悬停效果
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.borderColor = 'var(--secondary)';
        this.style.boxShadow = '0 20px 40px rgba(255, 0, 160, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.borderColor = 'rgba(255, 0, 160, 0.1)';
        this.style.boxShadow = 'none';
    });
});

// 联系项悬停效果
const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(20px) scale(1.02)';
        this.style.borderColor = 'var(--accent)';
        this.style.boxShadow = '0 15px 30px rgba(121, 40, 202, 0.15)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0) scale(1)';
        this.style.borderColor = 'rgba(121, 40, 202, 0.1)';
        this.style.boxShadow = 'none';
    });
});

// AI至上网格项悬停效果
const aiFirstItems = document.querySelectorAll('.ai-first-item');
aiFirstItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(2deg)';
        this.style.borderColor = 'var(--primary)';
        this.style.boxShadow = '0 15px 30px rgba(0, 255, 204, 0.15)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0)';
        this.style.borderColor = 'rgba(0, 255, 204, 0.1)';
        this.style.boxShadow = 'none';
    });
});

// 社交媒体链接悬停效果
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.2)';
        this.style.color = 'var(--primary)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.color = 'var(--light)';
    });
});

// 粒子背景效果
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 100;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        
        // 随机大小
        const size = Math.random() * 3 + 1;
        
        // 随机位置
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // 随机颜色
        const colors = ['var(--primary)', 'var(--secondary)', 'var(--accent)'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // 随机动画持续时间
        const duration = Math.random() * 20 + 10;
        
        // 随机动画延迟
        const delay = Math.random() * 5;
        
        // 设置粒子样式
        particle.style.position = 'absolute';
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = color;
        particle.style.borderRadius = '50%';
        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;
        particle.style.opacity = '0.3';
        particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
        
        particlesContainer.appendChild(particle);
    }
}

// 添加浮动动画
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0px) rotate(0deg);
        }
        50% {
            transform: translateY(-50px) rotate(180deg);
        }
    }
`;
document.head.appendChild(style);

// 页面加载动画
window.addEventListener('load', function() {
    createParticles();
    handleScrollAnimation();
});

// 滚动事件监听
window.addEventListener('scroll', handleScrollAnimation);

// 初始化页面
function initPage() {
    // 滚动到顶部
    window.scrollTo(0, 0);
    
    // 触发初始动画
    setTimeout(() => {
        handleScrollAnimation();
    }, 100);
}

// 调用初始化函数
initPage();