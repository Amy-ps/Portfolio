// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.backgroundColor = '#111';
            nav.style.padding = '10px 0';
            nav.style.transition = 'all 0.3s ease';
        } else {
            nav.style.backgroundColor = '#222';
            nav.style.padding = '20px 0';
        }
    });

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // 减去导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    });

    // 技能条动画
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillLevel = entry.target.querySelector('.skill-level');
                const width = skillLevel.style.width;
                skillLevel.style.width = '0';
                setTimeout(() => {
                    skillLevel.style.width = width;
                }, 300);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.skill').forEach(skill => {
        observer.observe(skill);
    });

    // 表单提交处理
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                // 在实际应用中，这里应该有AJAX请求发送表单数据到服务器
                alert('表单提交成功！感谢您的留言。');
                contactForm.reset();
            } else {
                alert('请填写完整的表单信息。');
            }
        });
    }

    // 图片懒加载效果
    const lazyLoadImages = function() {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('src');
                    if (src && src.includes('images/') && !src.includes('placeholder')) {
                        // 模拟图片加载延迟
                        setTimeout(() => {
                            img.style.opacity = '0';
                            img.style.transition = 'opacity 0.5s ease';
                            setTimeout(() => {
                                img.style.opacity = '1';
                            }, 100);
                        }, 300);
                    }
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img').forEach(img => {
            imageObserver.observe(img);
        });
    };

    lazyLoadImages();

    // 添加页面载入动画
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // 为项目卡片添加悬停效果
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
    });
});