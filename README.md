# Bose Landing Page

Адаптивний лендінг **Bose** (Лабораторна робота №10, Варіант 3: **BEM + @layer**).

## Технології та інструменти

- **Збірка:** Vite + Pug + SCSS
- **CSS-архітектура:** BEM + CSS Cascade Layers (`@layer base, layout, components, utilities`)
- **Сітка:** Mobile First (320px — 2 колонки, 744px — 6 колонок, 1260px — 12 колонок)
- **Якість коду:** PostCSS (Autoprefixer), Stylelint, Prettier, Husky, lint-staged

## Декомпозиція БЕМ-блоків

- `page` — кореневий блок сторінки
- `header` — верхня панель із логотипом, телефоном (з появою номера при наведенні) та кнопкою бургер-меню
- `hero` — головний екран зі звуковою хвилею та заголовком
- `menu` — повноекранне меню-оверлей (працює без JS через `:target`)
- `nav` — навігаційний список посилань у меню
- `section-title` — заголовок секцій (із модифікатором `--align-left`)
- `recommended` — секція рекомендованих товарів
- `product-card` — картка товару з фото, назвою, категорією та ціною
- `categories` — секція категорій товарів
- `category` — блок окремої категорії з адаптивною сіткою зображень (`--wide`, `--square`)
- `button` — універсальна кнопка зі станами default / hover / active (та модифікатором `--secondary`)
- `benefits` — секція переваг покупки («Why buy direct from Bose»)
- `contacts` — секція зворотного зв'язку та контактної інформації
- `field` — поле вводу форми та текстова область (`--textarea`)
- `footer` — нижній повноширинний банер сторінки

## Перевірка якості

### W3C Validator

![W3C Validator](./screenshots/verification_of_results_1.png)

### PageSpeed Insights

- **Mobile:** ![PageSpeed Mobile](./screenshots/verification_of_results_2.1.png)
- **Desktop:** ![PageSpeed Desktop](./screenshots/verification_of_results_2.2.png)

### PerfectPixel

- **Mobile / Tablet:** ![PerfectPixel 1](./screenshots/verification_of_results_3.1.png)
- **Desktop:** ![PerfectPixel 2](./screenshots/verification_of_results_3.2.png)
