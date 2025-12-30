// 导航栏平滑滚动
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 回到顶部按钮
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backToTopBtn.style.display = window.scrollY > 500 ? 'flex' : 'none';
});
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 模块标题动画
document.querySelectorAll('.section-title').forEach(title => {
    title.addEventListener('mouseenter', () => {
        title.style.color = '#4299e1';
        title.style.transition = 'color 0.3s';
    });
    title.addEventListener('mouseleave', () => {
        title.style.color = '#2d3748';
    });
});

// 卡片 hover 动效增强
document.querySelectorAll('.award-card, .project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
        card.style.transition = 'all 0.3s';
    });
    card.addEventListener('mouseleave', () => {
        card.style.boxShadow = 'none';
    });
});