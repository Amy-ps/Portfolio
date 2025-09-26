// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 中英文翻译对象
    const translations = {
        // 标题和导航
        title: 'Portfolio',
        'nav-about': 'About',
        'nav-projects': 'Projects',
        'nav-skills': 'Skills',
        'nav-contact': 'Contact',
        
        // 英雄区域
        'hero-title': 'Welcome to My Portfolio',
        'hero-subtitle': 'Showcasing my creativity and technical skills',
        'view-works': 'View Works',
        
        // 关于我区域
        'about-title': 'About Me',
        'about-intro': 'Introduction',
        'about-text-1': 'I am a designer and developer with 5 years of experience, specializing in creating digital products that combine aesthetic value and practical functionality. I excel at transforming complex technical concepts into intuitive and user-friendly interfaces, providing users with exceptional experiences.',
        'about-text-2': 'My design philosophy is "people-oriented", always putting user needs first. Whether it is web design, mobile application development or brand design, I am committed to helping clients achieve their business goals through innovative solutions.',
        'about-text-3': 'I love continuously learning and exploring new technologies, and I am passionate about participating in open source projects and design community activities. In my spare time, I enjoy traveling, photography, and reading, which provide a constant source of inspiration for my creations.',
        
        // 专业经历
        'about-experience': 'Professional Experience',
        'exp-title-1': 'Senior UI/UX Designer',
        'exp-company-1': 'XYZ Technology Co., Ltd.',
        'exp-desc-1-1': 'Responsible for user experience design and interface optimization of the company\'s core products',
        'exp-desc-1-2': 'Led the design team to complete multiple important projects, improving user satisfaction by 30%',
        'exp-desc-1-3': 'Established and improved the company\'s design system and component library',
        'exp-title-2': 'Front-end Developer',
        'exp-company-2': 'ABC Internet Company',
        'exp-desc-2-1': 'Responsible for front-end development of the company\'s official website and mobile applications',
        'exp-desc-2-2': 'Optimized page loading performance, increasing loading speed by 40%',
        'exp-desc-2-3': 'Participated in cross-departmental collaboration to ensure smooth product development',
        'exp-title-3': 'Web Designer',
        'exp-company-3': 'DEF Creative Studio',
        'exp-desc-3-1': 'Designed responsive websites and brand identities for various clients',
        'exp-desc-3-2': 'Participated in the entire process from conceptual design to final implementation',
        'exp-desc-3-3': 'Assisted the development team in accurately reproducing design drafts',
        
        // 个人成就
        'about-achievements': 'Achievements & Certifications',
        'achievement-1-title': 'UI Design Competition Gold Award',
        'achievement-1-desc': '2022 National Digital Design Competition',
        'achievement-2-title': 'Adobe Certified Expert',
        'achievement-2-desc': 'Adobe Creative Suite Master',
        'achievement-3-title': 'Google UX Design Professional Certificate',
        'achievement-3-desc': 'Google Certified UX Designer',
        'achievement-4-title': 'Successfully Delivered 50+ Projects',
        'achievement-4-desc': 'Provided design services for 20+ domestic and foreign clients',
        
        // 项目展示
        'projects-title': 'Projects',
        'project-1-title': 'Project Name 1',
        'project-1-desc': 'Project description content, introducing the main functions and technical points of this project.',
        'project-2-title': 'Project Name 2',
        'project-2-desc': 'Project description content, introducing the main functions and technical points of this project.',
        'project-3-title': 'Project Name 3',
        'project-3-desc': 'Project description content, introducing the main functions and technical points of this project.',
        'view-details': 'View Details',
        
        // 技能
        'skills-title': 'Skills',
        'skill-frontend': 'Front-end Development',
        'skill-ui': 'UI/UX Design',
        'skill-backend': 'Back-end Development',
        'skill-mobile': 'Mobile Application Development',
        
        // 联系方式
        'contact-title': 'Contact',
        'contact-form-title': 'Leave Me a Message',
        'contact-name': 'Name',
        'placeholder-name': 'Please enter your name',
        'contact-email': 'Email',
        'placeholder-email': 'Please enter your email',
        'contact-message': 'Message',
        'placeholder-message': 'Please enter what you want to say to me',
        'contact-submit': 'Send Message',
        'contact-info-title': 'Contact Information',
        'contact-phone': 'Phone',
        'contact-address': 'Address',
        'contact-address-value': 'Example Building, Chaoyang District, Beijing',
        'follow-me': 'Follow Me',
        'social-wechat': 'WeChat',
        'social-weibo': 'Weibo',
        'social-github': 'GitHub',
        'social-linkedin': 'LinkedIn',
        
        // 页脚
        footer: '© 2023 Portfolio. All rights reserved.'
    };
    
    // 当前语言状态
    let currentLang = 'zh';
    
    // 从localStorage加载用户语言偏好
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang) {
        currentLang = savedLang;
        // 更新语言切换按钮文本
        document.getElementById('langToggle').textContent = currentLang === 'zh' ? 'EN' : '中文';
        // 如果保存的是英文，立即切换到英文
        if (savedLang === 'en') {
            switchLanguage('en');
        }
    }
    
    // 语言切换函数
    function switchLanguage(lang) {
        currentLang = lang;
        
        // 保存用户语言偏好
        localStorage.setItem('preferredLanguage', currentLang);
        
        // 更新语言切换按钮文本
        document.getElementById('langToggle').textContent = currentLang === 'zh' ? 'EN' : '中文';
        
        // 更新页面语言
        document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
        
        // 更新所有带有data-lang属性的元素
        document.querySelectorAll('[data-lang]').forEach(el => {
            const key = el.getAttribute('data-lang');
            if (translations[key]) {
                el.textContent = currentLang === 'zh' ? el.getAttribute('data-original-text') || el.textContent : translations[key];
            }
        });
        
        // 更新所有带有data-lang-placeholder属性的元素的占位符
        document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
            const key = el.getAttribute('data-lang-placeholder');
            if (translations[key]) {
                el.placeholder = currentLang === 'zh' ? el.getAttribute('data-original-placeholder') || el.placeholder : translations[key];
            }
        });
    }
    
    // 为所有带有data-lang属性的元素保存原始文本
    document.querySelectorAll('[data-lang]').forEach(el => {
        el.setAttribute('data-original-text', el.textContent);
    });
    
    // 为所有带有data-lang-placeholder属性的元素保存原始占位符
    document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
        el.setAttribute('data-original-placeholder', el.placeholder);
    });
    
    // 添加语言切换按钮点击事件
    document.getElementById('langToggle').addEventListener('click', function() {
        const newLang = currentLang === 'zh' ? 'en' : 'zh';
        switchLanguage(newLang);
    });
    
    // 深色/浅色模式切换功能
    // 当前主题状态
    let currentTheme = 'light';
    
    // 检测系统主题偏好
    function detectSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }
    
    // 从localStorage加载主题偏好
    function loadThemePreference() {
        const savedTheme = localStorage.getItem('preferredTheme');
        if (savedTheme) {
            currentTheme = savedTheme;
        } else {
            // 如果没有保存的偏好，使用系统偏好
            currentTheme = detectSystemTheme();
        }
    }
    
    // 应用主题
    function applyTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            document.getElementById('themeToggle').textContent = '☀️';
        } else {
            document.body.classList.remove('dark-mode');
            document.getElementById('themeToggle').textContent = '🌙';
        }
    }
    
    // 主题切换函数
    function switchTheme() {
        // 切换主题
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        // 保存主题偏好到localStorage
        localStorage.setItem('preferredTheme', currentTheme);
        
        // 应用新主题
        applyTheme(currentTheme);
    }
    
    // 初始化主题
    loadThemePreference();
    applyTheme(currentTheme);
    
    // 添加主题切换按钮点击事件
    if (document.getElementById('themeToggle')) {
        document.getElementById('themeToggle').addEventListener('click', switchTheme);
    }
    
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