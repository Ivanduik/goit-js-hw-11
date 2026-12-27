# GoIT JS HW 11 — Image Search

Запуск із кореня проєкту (Node.js 24):

    npm ci
    npm run dev

Відкрий адресу Vite. У полі Pixabay API key введи свій ключ з https://pixabay.com/api/docs/ і виконай пошук. Ключ зберігається в sessionStorage поточної вкладки. Для локальної розробки можна створити src/.env.local з VITE_PIXABAY_API_KEY=... і перезапустити Vite. Не публікуй збірку з особистим ключем, бо він буде доступний у браузері.

Для перевірки збірки виконай npm run build і npm run preview. Для GitHub Pages обери GitHub Actions у Settings → Pages та запусти workflow з main. Без вбудованого ключа відвідувач вводить власний ключ.
