
        //  Получаем элементы
        const openBtn = document.getElementById('openBtn');
        const popup = document.getElementById('popup');
        const closeBtn = document.getElementById('closeBtn');
        const form = document.getElementById('feedbackForm');
        const messageDiv = document.getElementById('messageDiv');
        
        //  Открытие формы
        openBtn.onclick = () => {
            popup.style.display = 'block';
            history.pushState({form: true}, '', '#form');
            loadFromStorage();
        };
        
        //  Закрытие формы
        closeBtn.onclick = () => {
            popup.style.display = 'none';
            history.back();
        };
        
        //  Кнопка "Назад" в браузере oppostate срабатывает после изменения записи истории браузера 
        window.onpopstate = () => popup.style.display = 'none';
        
        //  Сохранение в LocalStorage
        form.oninput = () => {
            const data = {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                organization: document.getElementById('organization').value,
                message: document.getElementById('message').value
            };
            localStorage.setItem('formData', JSON.stringify(data));
        };
        
        // 6. Загрузка из LocalStorage
        function loadFromStorage() {
            const saved = localStorage.getItem('formData');
            if (saved) {
                const data = JSON.parse(saved);
                for (let key in data) {
                    document.getElementById(key).value = data[key] || '';
                }
            }
        }
        
        // 7. Отправка формы
        form.onsubmit = async (e) => {
            e.preventDefault();
            
            // Собираем данные
            const formData = {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                organization: document.getElementById('organization').value,
                message: document.getElementById('message').value
            };
            
            try {
                // Отправляем на Slapform 
                const response = await fetch('https://api.slapform.com/YOUR_EMAIL@example.com', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(formData)
                });
                
                if (response.ok) {
                    showMessage('Успешно отправлено!', 'success');
                    form.reset();
                    localStorage.removeItem('formData');
                    setTimeout(() => popup.style.display = 'none', 2000);
                } else {
                    throw new Error('Ошибка сервера');
                }
            } catch (error) {
                showMessage('Ошибка отправки', 'error');
            }
        };
        
        // 8. Показ сообщений
        function showMessage(text, type) {
            messageDiv.textContent = text;
            messageDiv.className = 'message ' + type;
            messageDiv.style.display = 'block';
            setTimeout(() => messageDiv.style.display = 'none', 3000);
        }
