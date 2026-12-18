# Order Dice · v0.5

[Открыть конструктор](https://kramdm.github.io/order-dice/) · [Индекс открытых данных](https://kramdm.github.io/order-dice/api/v1/index.json)

Независимый русскоязычный конструктор для Bolt Action V3. В стартовом ростере «Севастополь · 1942» шесть взводов, 3000 очков и 30 кубиков. Для своей сборки нажми **＋ Ростер**. Интерфейс работает без регистрации и внешних библиотек.

## Возможности

- Выбери армию и год. Год скрывает модели с известной более поздней датой. Профили без даты остаются видимыми.
- Выбери взвод, добавь юнит и настрой его опыт и оснащение. Фиксированная ручная цена включает все опции. Чтобы изменить численность у фиксированного профиля, запиши состав в заметку и введи итоговую цену.
- Карточки показывают доступные характеристики основного оружия. Количество атак указано за одно оружие. Модификаторы и часть вторичного вооружения требуют сверки с книгой.
- В режиме **В бой** отмечай приказы, пины, потери и выбывшие юниты. Счётчик потерь ведётся вручную. Выбытие отмечается отдельно. Следующий ход сбрасывает приказы. Сброс боя очищает отметки без изменения стоимости армии.
- Копия создаёт новый ростер без состояния боя. Отмена работает в текущей вкладке до перезагрузки.

## Данные и ограничения

Включены 312 базовых конфигураций из 18 списков. Полнота различается. В отдельных списках доступны базовые варианты из бесплатных PDF за апрель 2025 года, для некоторых армий уже опубликованы новые книги. Стоимость и доступность зависят от издания и условий игры. Базовые проверки не сертифицируют турнирную легальность. Отдельно проверь специальные слоты, инженерные и разведывательные взводы, национальные исключения, хронологию, тягачи и транспорт. Для отсутствующих профилей есть ручной ввод.

Ростеры сохраняются в localStorage конкретного браузера. JSON включает заметки и бой, подходит для резервной копии. Поддержан импорт orderdice-1 и orderdice-5. Публичная ссылка содержит сжатый состав в URL-фрагменте, без заметок и состояния боя. Это не шифрование. Названия ростера, взводов и пользовательских подразделений видны всем получателям ссылки. При открытии копия добавляется только после подтверждения. Сайт не содержит аналитики и не отправляет ростеры на сервер. GitHub Pages обслуживает загрузку статических файлов.

## Разработка

Открой index.html напрямую или запусти локальный HTTP-сервер. Node.js 24 нужен только для тестов и сборки.

```sh
node test.cjs
node build.cjs
```

GitHub Actions при изменении main и ручном запуске проверяет конфигурации, считает очки, проверяет совместимость, обмен и ход партии. Затем формирует dist с HTML и статическим API и публикует его в Pages. API доступен только для чтения. Нет серверной базы игроков и постоянного HTTP-процесса.

- /api/v1/index.json — список армий и размеры каталогов
- /api/v1/DE.json и /api/v1/SU.json — примеры профилей
- /api/v1/sample.json — демо для импорта

Позиции в db и more соответствуют постоянным идентификаторам сохранений. Новые профили добавляй в конец. Для изменения порядка или цен нужна миграция. Имена и обозначения принадлежат их правообладателям. Проект не связан с Warlord Games.

## Sources

- [Warlord Games · списки и поправки](https://warlord-community.warlordgames.com/bolt-action-army-list-downloads/)
- [EasyArmy · пример V3](https://wg.easyarmy.com/BoltAction/ViewL/3e5931e2-d0cc-4d3d-b7e1-0b4e2dfb1f06)
- [Германия · FAQ, сентябрь 2026](https://wg.easyarmy.com/Content/BoltAction/PDF/2026-09/BA3_Germany_Errata-FAQ_Sep26.pdf)
- [Warlord Games · Италия](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_Italy-Army-List_April-2025.pdf)
- [Warlord Games · Финляндия](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_Finland-Army-List_April-2025_ed.pdf)
- [Warlord Games · Польша](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_Poland-Army-List_April-2025.pdf)
- [Warlord Games · Венгрия](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_Hungary-Army-List_April-2025.pdf)
- [Warlord Games · Румыния](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_Romania-Army-List_April-2025.pdf)
- [Warlord Games · Франция](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_France-Army-List_April-2025.pdf)
- [Warlord Games · Бельгия](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_Belgium-Army-List_April-2025.pdf)
- [Warlord Games · Нидерланды](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_The-Netherlands-Army-List_April-2025.pdf)
- [Warlord Games · Болгария](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_Bulgaria-Army-List_April-2025.pdf)
- [Warlord Games · Греция](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_Greece-Army-List_April-2025.pdf)
- [Warlord Games · Норвегия](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_Norway-Army-List_April-2025.pdf)
- [Warlord Games · Партизаны](https://warlord-community.warlordgames.com/wp-content/uploads/2025/04/BA3_Partisans-Army-List_April-2025.pdf)
- [Chicago Dice · stars and stripes us starter army i third edition](https://chicagodice.org/stars-and-stripes-us-starter-army-i-third-edition/)
- [Chicago Dice · currahee us airborne d day starter army i third edition](https://chicagodice.org/bolt-action-beginners-guide/starter-army-guides/currahee-us-airborne-d-day-starter-army-i-third-edition/)
- [Chicago Dice · cross of iron german grenadiers starter army i third edition](https://chicagodice.org/cross-of-iron-german-grenadiers-starter-army-i-third-edition/)
- [Chicago Dice · german fallschirmjager winter starter army ii third edition](https://chicagodice.org/german-fallschirmjager-winter-starter-army-ii-third-edition/)
- [Chicago Dice · rattenkrieg german veteran infantry starter army i third edition](https://chicagodice.org/rattenkrieg-german-veteran-infantry-starter-army-i-third-edition/)
- [Chicago Dice · for king and country british canadian starter army i third edition](https://chicagodice.org/for-king-and-country-british-canadian-starter-army-i-third-edition/)
- [Chicago Dice · ayo gorkhali gurkha starter army i third edition](https://chicagodice.org/ayo-gorkhali-gurkha-starter-army-i-third-edition/)
- [Chicago Dice · red star rising soviet army 1941 43 starter army i third edition](https://chicagodice.org/red-star-rising-soviet-army-1941-43-starter-army-i-third-edition/)
- [Chicago Dice · forward to berlin soviet army 1943 45 starter army i third edition](https://chicagodice.org/forward-to-berlin-soviet-army-1943-45-starter-army-i-third-edition/)
- [Chicago Dice · for the emperor japanese starter army i third edition](https://chicagodice.org/for-the-emperor-japanese-starter-army-i-third-edition/)
- [Chicago Dice · british airborne starter army ii third edition](https://chicagodice.org/british-airborne-starter-army-ii-third-edition/)