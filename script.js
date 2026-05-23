document.addEventListener('DOMContentLoaded', () => {
    console.log('🎮 GameTips & OS — загружен с источниками и ссылками!');

    // Плавное появление карточек
    const animatedElements = document.querySelectorAll('.card, .os-card, .guide-card, .resource-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -10px 0px' });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(18px)';
        el.style.transition = 'opacity 0.4s ease-out, transform 0.4s ease-out';
        observer.observe(el);
    });

    // Toast-уведомления
    function showToast(message) {
        const existingToast = document.querySelector('.custom-toast');
        if (existingToast) existingToast.remove();
        
        const toast = document.createElement('div');
        toast.className = 'custom-toast';
        toast.innerHTML = `<div style="display: flex; align-items: center; gap: 8px;"><span>💡</span><span>${escapeHtml(message.length > 110 ? message.slice(0,110)+'…' : message)}</span></div>`;
        toast.style.cssText = `
            position: fixed; bottom: 25px; left: 50%; transform: translateX(-50%);
            background: #1e2a3acc; backdrop-filter: blur(12px); color: #f0f3ff;
            padding: 0.7rem 1.5rem; border-radius: 60px; font-size: 0.85rem;
            z-index: 9999; border: 1px solid #5f8effaa; box-shadow: 0 10px 20px rgba(0,0,0,0.4);
            max-width: 85vw; text-align: center; pointer-events: none;
            font-family: 'Inter', sans-serif;
        `;
        document.body.appendChild(toast);
        setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 2200);
    }

    function escapeHtml(str) {
        return str.replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }

    // Клики по советам
    const allTips = document.querySelectorAll('.tip-list li, .os-tips li, .guide-list li');
    allTips.forEach(tip => {
        tip.style.cursor = 'pointer';
        tip.addEventListener('click', (e) => {
            e.stopPropagation();
            let tipText = tip.innerText.trim().substring(0, 130);
            showToast(tipText);
        });
    });

    // Копирование кода
    const codeBlocks = document.querySelectorAll('code');
    codeBlocks.forEach(code => {
        code.title = 'Нажмите, чтобы скопировать';
        code.addEventListener('click', (e) => {
            e.stopPropagation();
            const textToCopy = code.innerText;
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast(`📋 Скопировано: ${textToCopy.length > 50 ? textToCopy.slice(0,50)+'…' : textToCopy}`);
            }).catch(() => showToast('❌ Не удалось скопировать'));
        });
    });

    // Предупреждение при клике на внешние ссылки
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            console.log(`🔗 Переход по ссылке: ${link.href}`);
        });
    });

    // Счётчик советов
    const totalTipsCount = document.querySelectorAll('.tip-list li, .os-tips li').length;
    const heroP = document.querySelector('.hero p');
    if (heroP && totalTipsCount > 0 && !heroP.innerText.includes('советов')) {
        heroP.innerHTML += ` &nbsp;✨ <span style="background:#1e2a4a; padding:2px 12px; border-radius:40px; font-size:0.7rem;">${totalTipsCount}+ советов</span>`;
    }
});