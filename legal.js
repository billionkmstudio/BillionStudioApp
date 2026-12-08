let currentLang = 'en';
        
        function toggleLanguage() {
            currentLang = currentLang === 'en' ? 'zh' : 'en';
            
            // Toggle button text
            document.querySelector('.lang-switch').textContent = currentLang === 'en' ? '中文' : 'English';
            
            // Toggle content visibility
            document.querySelectorAll('.content-en, .title-en, .text-en').forEach(el => {
                el.style.display = currentLang === 'en' ? 'block' : 'none';
            });
            
            document.querySelectorAll('.content-zh, .title-zh, .text-zh').forEach(el => {
                el.style.display = currentLang === 'zh' ? 'block' : 'none';
            });
        }

document.querySelector('.lang-switch').addEventListener('click', toggleLanguage);
