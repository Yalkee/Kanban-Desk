<div align="center">
  <h6>Выберите язык / Select language</h6>
  <p>
    <a href="README.md"><img src="https://img.shields.io/badge/Русский-RU-skyblue" alt="Русский"></a>
    <a href="README.en.md"><img src="https://img.shields.io/badge/English-GB-skyblue" alt="English"></a>
  </p>
</div>

---

<table border="0" align="center">
      <tr>
         <td>
            <img src="https://github.com/somenmi/images/raw/main/Yalkee_Corporation/Kanban-Desk/logo.png" width="160" height="160" align="center">
         </td>
        <td align="center" width="500">
            <h1><a href="https://yalkee.github.io/Kanban-Desk">Kanban Desk</a></h1>
            <h6>Минималистичная канбан-доска под GitHub Pages</h6>
            <p><strong>Инструмент управления задачами с тонкой настройкой внешнего вида, работающий прямо в браузере без сервера</strong></p>
         </td>
      </tr>
</table>

<div align="center">

[![Platform](https://img.shields.io/badge/WEB-APP-pink.svg)](https://github.com/Yalkee/Kanban-Desk)
[![Language](https://img.shields.io/badge/LANG-JS-pink.svg)](https://github.com/Yalkee/Kanban-Desk)
[![License](https://img.shields.io/badge/LICENSE-MIT-pink.svg)](https://github.com/Yalkee/Kanban-Desk)
[![Version](https://img.shields.io/badge/VERS.-1.0.0-pink.svg)](https://github.com/Yalkee/Kanban-Desk)

</div>

---

**Kanban Desk** - персональная канбан-доска, которая живёт на GitHub Pages. Всё сохраняется в локальном хранилище браузера, не требует регистрации и работает офлайн после первого открытия.

- Создание, редактирование и удаление задач с иконками и цветами
- Перетаскивание задач между колонками стрелками или двойным кликом
- Полная настройка внешнего вида: размеры, шрифты, тени, темы
- Экспорт и импорт всех данных в JSON
- Тёмная и светлая темы, скругления, плавность анимаций
- Растягивание колонок по высоте экрана (удобный режим)
- Поддержка 150+ иконок Remix Icon
- EN/RU интерфейс (переключается в настройках)
- Полностью офлайн-режим (Service Worker)

---

## ✦ Установка и запуск

1. Склонируйте репозиторий или сделайте форк
2. Включите GitHub Pages для ветки `main` в настройках репозитория
3. Откройте [https://yalkee.github.io/Kanban-Desk](https://yalkee.github.io/Kanban-Desk)
4. Или просто откройте `index.html` локально (офлайн будет работать после первого открытия через GitHub Pages)

## ✦ Как использовать

- Нажмите `+` в колонке, чтобы создать задачу
- Двойной клик по задаче - открыть редактор (название, цвет, иконка)
- Наведите на задачу и используйте стрелки для перемещения между колонками
- Кнопка настроек (шестерёнка) в правом верхнем углу: изменение колонок, тем, масштаба, шрифтов и языка
- F1 - быстрый доступ к настройкам
- Экспорт/импорт JSON для резервного копирования всей доски (и конфигураций настроек)

## ✦ Использованные библиотеки

- [Remix Icon](https://remixicon.com/) - иконки (загружаются с CDN, кэшируются для офлайна)

## ✦ Системные требования

- Любой современный браузер с поддержкой Service Worker (Chrome, Firefox, Edge, Safari)
- Для офлайн-режима требуется HTTPS (автоматически на GitHub Pages)
- JavaScript должен быть включён

---

<div align="center">

**© 2026 Yalkee** · Лицензия MIT

</div>