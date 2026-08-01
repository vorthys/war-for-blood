# War for Blood

Сайт-визитка **World PvP гильдии Орды «War for Blood»** («Война ради крови»).

**Проект:** Project Ascension
**Реалм:** Волджин — Conquest of Azeroth
**Фракция:** Орда
**Профиль:** World PvP

## О чём сайт

Одностраничник с разделами:

- **О гильдии** — кто мы и зачем переезжаем на Волджин
- **Орда против Альянса** — фракционный разворот
- **Ascension · Волджин** — что такое Conquest of Azeroth: 21 класс, 70 специализаций, роль поддержки, древа талантов, Expanded Azeroth, Hybrid Risk PvP/PvE, Prestige
- **21 новый класс** — полный список классов реалма
- **Активности** — World PvP, совместные БГ и арены, PvE, живой Discord, внутренняя жизнь гильдии
- **Требования** — что мы просим от бойца
- **Олд состав** — доска сбора по ролям
- **Видео** и **Вступить**

## Стек

Чистые HTML + CSS + JS, без сборки и зависимостей.

- Шрифт Cormorant Infant (локальные woff/woff2)
- Фон — гифка горящего Тельдрассила, поверх canvas с углями
- Скролл-ревилы на IntersectionObserver
- Адаптив от 360px до 1920px+
- `prefers-reduced-motion` поддерживается

## Локальный запуск

```bash
python -m http.server 8765
```

Затем открыть <http://localhost:8765>.

Открывать `index.html` двойным кликом не стоит: Chrome блокирует локальные шрифты по `file://`, и вместо Cormorant подставится Georgia.

## Структура

```
index.html
css/style.css
js/main.js
images/     — эмблема, гифки, фоны, иконки
fonts/      — Cormorant Infant
```

## Связь

Discord: <https://discord.gg/rxbsSjx6t>

---

Не аффилирован с Blizzard Entertainment и Project Ascension.
