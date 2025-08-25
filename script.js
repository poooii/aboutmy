document.addEventListener('DOMContentLoaded', function() {
    // 语言切换功能
    const langSwitcher = document.querySelector('.lang-switcher');
    if (langSwitcher && typeof translations !== 'undefined') {
        let currentLang = 'zh'; // 默认语言

        const setLanguage = (lang) => {
            document.querySelectorAll('[data-lang]').forEach(element => {
                const key = element.getAttribute('data-lang');
                if (translations[lang] && translations[lang][key]) {
                    if (element.placeholder !== undefined) {
                        element.placeholder = translations[lang][key];
                    } else {
                        element.innerText = translations[lang][key];
                    }
                }
            });
            document.documentElement.lang = lang;
            currentLang = lang;

            // 更新激活状态
            langSwitcher.querySelectorAll('.lang-link').forEach(link => {
                link.classList.remove('active');
            });
            langSwitcher.querySelector(`[data-lang-switch="${lang}"]`).classList.add('active');
        };

        langSwitcher.addEventListener('click', (e) => {
            if (e.target.matches('.lang-link')) {
                e.preventDefault();
                const newLang = e.target.getAttribute('data-lang-switch');
                if (newLang !== currentLang) {
                    setLanguage(newLang);
                }
            }
        });

        // 设置初始语言
        setLanguage(currentLang);
    }

    // 导航栏响应式功能
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');
    const header = document.querySelector('header');

    // 导航栏滚动效果
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    burger.addEventListener('click', function() {
        // 切换导航菜单
        nav.classList.toggle('nav-active');
        
        // 导航链接动画
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
        
        // 汉堡按钮动画
        burger.classList.toggle('toggle');
    });
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // 减去导航栏高度
                    behavior: 'smooth'
                });
                
                // 如果在移动设备上，点击后关闭导航菜单
                if (nav.classList.contains('nav-active')) {
                    nav.classList.remove('nav-active');
                    burger.classList.remove('toggle');
                    
                    navLinks.forEach(link => {
                        link.style.animation = '';
                    });
                }
            }
        });
    });
    
    // 表单提交处理
    const contactForm = document.getElementById('inquiry-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = {
                name: document.getElementById('name').value,
                contact: document.getElementById('contact').value,
                projectType: document.getElementById('project-type').value,
                message: document.getElementById('message').value
            };
            
            // 在实际应用中，这里应该发送数据到服务器
            // 这里仅做演示，显示提交成功消息
            alert('感谢您的咨询！我们会尽快与您联系。');
            contactForm.reset();
        });
    }
    
    // 添加滚动动画效果
    const scrollElements = document.querySelectorAll('.project-card, .skill-category, .solution-item, .about-text, .about-image, .contact-info, .contact-form');
    
    const elementInView = (el, percentageScroll = 100) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= 
            (window.innerHeight || document.documentElement.clientHeight) * (percentageScroll/100)
        );
    };
    
    const displayScrollElement = (element) => {
        element.classList.add('scrolled');
    };
    
    const hideScrollElement = (element) => {
        element.classList.remove('scrolled');
    };
    
    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 90)) {
                displayScrollElement(el);
            } else {
                // 如果需要滚动出视图时隐藏，则取消注释下一行
                // hideScrollElement(el);
            }
        });
    };
    
    // 初始检查元素是否在视图中
    handleScrollAnimation();
    
    // 监听滚动事件
    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });
    
    // 添加CSS类用于滚动动画
    document.head.insertAdjacentHTML('beforeend', `
        <style>
            .project-card, .skill-category, .solution-item, .about-text, .about-image, .contact-info, .contact-form, .animate-text, .animate-text-delay {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.8s ease-out, transform 0.8s ease-out;
            }
            
            .project-card.scrolled, .skill-category.scrolled, .solution-item.scrolled, .about-text.scrolled, .about-image.scrolled, .contact-info.scrolled, .contact-form.scrolled {
                opacity: 1;
                transform: translateY(0);
            }

            .animate-text, .animate-text-delay {
                animation: text-fade-in 1s ease-out forwards;
            }

            .animate-text-delay {
                animation-delay: 0.2s;
            }

            @keyframes text-fade-in {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .burger.toggle .line1 {
                transform: rotate(-45deg) translate(-5px, 6px);
            }
            
            .burger.toggle .line2 {
                opacity: 0;
            }
            
            .burger.toggle .line3 {
                transform: rotate(45deg) translate(-5px, -6px);
            }
        </style>
    `);
});