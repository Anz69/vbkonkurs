// Chat threads — each thread is a conversation chain that plays out in order.
// Messages within a thread are sent 1.5-3s apart.
// Between threads there's a longer pause (4-8s).

export const chatThreads = [
  // 1. Приветствие и взаимность
  [
    { avatar: '/assets/images/w1.jpg', name: 'Екатерина', text: 'Желаю всем удачи! :3' },
    { avatar: '/assets/images/m1.jpg', name: 'Олег', text: 'Взаимно ❤️' },
  ],

  // 2. Как сюда попали?
  [
    { avatar: '/assets/images/w3.jpg', name: 'Ольга Ефремова', text: 'Ну рассказывайте, как сюда попали? Мне приглашение на почту прислали 😏' },
    { avatar: '/assets/images/m3.jpg', name: 'Алексей', text: 'Мне тоже пришло пригласительное письмо' },
    { avatar: '/assets/images/w2.jpg', name: 'Наталья', text: 'И мне! Я сначала думала спам, оказалось нет 😄' },
  ],

  // 3. Глеб спрашивает → Макс жалуется → Ирина утешает
  [
    { avatar: '/assets/images/m4.jpg', name: 'Глеб', text: 'Ну что народ, как настроение? Уже выигрывали чё нибудь? 😎' },
    { avatar: '/assets/images/m5.jpg', name: 'Макс Подкутин', text: 'Глеб, настрой отличный, а вот удача подвела, только промокоды выиграл 😭' },
    { avatar: '/assets/images/w5.jpg', name: 'Ирина', text: 'Не расстраивайтесь, в следующий раз повезёт' },
  ],

  // 4. Сергей в шоке → Анна спрашивает → Сергей отвечает
  [
    { avatar: '/assets/images/m6.jpg', name: 'Сергей', text: 'Ребят, это реально работает! Я в шоке 🤯' },
    { avatar: '/assets/images/w6.jpg', name: 'Анна', text: 'Сергей, а что выиграли?' },
    { avatar: '/assets/images/m6.jpg', name: 'Сергей', text: 'Анна, 47 000 руб на карту пришли через 10 минут!' },
  ],

  // 5. Мария только зашла → Андрей объясняет
  [
    { avatar: '/assets/images/w7.jpg', name: 'Мария', text: 'Всем привет! Только зашла, что тут происходит? 🤔' },
    { avatar: '/assets/images/m7.jpg', name: 'Андрей', text: 'Мария, крути ленту и выигрывай, тут всё просто!' },
    { avatar: '/assets/images/w7.jpg', name: 'Мария', text: 'Ого, уже пробую, спасибо!' },
  ],

  // 6. Виктор выиграл → Дарья спрашивает → Виктор отвечает
  [
    { avatar: '/assets/images/m9.jpg', name: 'Виктор', text: 'Всем удачи! Я свои 25 000 уже получил ✅' },
    { avatar: '/assets/images/w10.jpg', name: 'Дарья', text: 'Виктор, на какую карту выводили?' },
    { avatar: '/assets/images/m9.jpg', name: 'Виктор', text: 'Дарья, на Сбербанк, деньги пришли моментально' },
  ],

  // 7. Олег спрашивает → Екатерина отвечает
  [
    { avatar: '/assets/images/m1.jpg', name: 'Олег', text: 'А можно несколько раз участвовать?' },
    { avatar: '/assets/images/w1.jpg', name: 'Екатерина', text: 'Олег, нет, один раз на человека написано же' },
    { avatar: '/assets/images/m1.jpg', name: 'Олег', text: 'Понял, ладно, тогда буду стараться с первого раза 😄' },
  ],

  // 8. Маргарита нервничала → Глеб тоже
  [
    { avatar: '/assets/images/w4.jpg', name: 'Маргарита', text: 'У меня прям руки тряслись когда крутила 😅' },
    { avatar: '/assets/images/m4.jpg', name: 'Глеб', text: 'Маргарита, я вообще чуть со стула не упал 😂' },
    { avatar: '/assets/images/w4.jpg', name: 'Маргарита', text: 'Хаха, я понимаю! Всё-таки такие деньги!' },
  ],

  // 9. Ирина хочет OZON → Макс жалуется → Анна его поддерживает
  [
    { avatar: '/assets/images/w5.jpg', name: 'Ирина', text: 'Хочу подарочный сертификат на OZON, скрестила пальцы 🤞' },
    { avatar: '/assets/images/m5.jpg', name: 'Макс Подкутин', text: 'А мне денежный приз выпал, но маленький 😔' },
    { avatar: '/assets/images/w6.jpg', name: 'Анна', text: 'Лучше маленький чем никакого, Макс!' },
    { avatar: '/assets/images/m5.jpg', name: 'Макс Подкутин', text: 'Анна, ты права, спасибо! 💪' },
  ],

  // 10. Вопрос о пошлине — цепочка ответов
  [
    { avatar: '/assets/images/m7.jpg', name: 'Андрей', text: 'Друзья, подскажите, пошлину обязательно платить?' },
    { avatar: '/assets/images/w7.jpg', name: 'Мария', text: 'Андрей, да, это по закону, 28 статья НК РФ' },
    { avatar: '/assets/images/m8.jpg', name: 'Павел', text: 'Мария, всё верно, без пошлины не получить выигрыш' },
    { avatar: '/assets/images/w8.jpg', name: 'Светлана', text: 'Я заплатила пошлину и получила 315 000, всё ок! 💰' },
    { avatar: '/assets/images/m2.jpg', name: 'Дмитрий', text: 'Светлана, красота! Поздравляю! 🎊' },
  ],

  // 11. Юлия ждёт → Сергей успокаивает
  [
    { avatar: '/assets/images/w9.jpg', name: 'Юлия', text: 'Блин, я так волнуюсь, жду ответа оператора...' },
    { avatar: '/assets/images/m6.jpg', name: 'Сергей', text: 'Юлия, не переживай, оператор ответит быстро!' },
    { avatar: '/assets/images/w9.jpg', name: 'Юлия', text: 'Спасибо, Сергей, успокоил немного 😅' },
  ],

  // 12. Дарья получила выплату — большая радость
  [
    { avatar: '/assets/images/w10.jpg', name: 'Дарья', text: 'Ура, мне одобрили выплату!!! 🥳🥳🥳' },
    { avatar: '/assets/images/m9.jpg', name: 'Виктор', text: 'Дарья, поздравляю! Сколько?' },
    { avatar: '/assets/images/w10.jpg', name: 'Дарья', text: 'Виктор, 315 тысяч!!! Не верю своим глазам!!!' },
    { avatar: '/assets/images/m1.jpg', name: 'Олег', text: 'Вот это да, везёт же людям 😃' },
    { avatar: '/assets/images/w1.jpg', name: 'Екатерина', text: 'Дарья, это невероятно! Поздравляем! 🎉' },
  ],

  // 13. Вопрос про Тинькофф → ответ
  [
    { avatar: '/assets/images/w3.jpg', name: 'Ольга Ефремова', text: 'Ребята, а вывод на карту Тинькофф работает?' },
    { avatar: '/assets/images/m3.jpg', name: 'Алексей', text: 'Ольга, да, я на Тинькофф выводил, всё пришло' },
    { avatar: '/assets/images/w3.jpg', name: 'Ольга Ефремова', text: 'Отлично, спасибо! Пошла пробовать 😊' },
  ],

  // 14. Наталья идёт крутить → Глеб желает удачи
  [
    { avatar: '/assets/images/w2.jpg', name: 'Наталья', text: 'Спасибо за ответы! Пошла крутить ленту!' },
    { avatar: '/assets/images/m4.jpg', name: 'Глеб', text: 'Наталья, удачи! 🍀' },
    { avatar: '/assets/images/w5.jpg', name: 'Ирина', text: 'Наталья, держу кулаки!' },
  ],

  // 15. Мошенничество? — успокаивают
  [
    { avatar: '/assets/images/w1.jpg', name: 'Екатерина', text: 'Кстати, кто знает откуда спонсоры? Это точно не мошенничество?' },
    { avatar: '/assets/images/m2.jpg', name: 'Дмитрий', text: 'Екатерина, я проверял, всё легально, спонсоры крупные магазины' },
    { avatar: '/assets/images/w5.jpg', name: 'Ирина', text: 'Я тоже сначала сомневалась, но получила деньги на карту, всё реально' },
    { avatar: '/assets/images/w8.jpg', name: 'Светлана', text: 'Я уже третий раз участвую в подобных акциях, первый раз попался настоящий сайт!' },
  ],

  // 16. Последний день — срочность
  [
    { avatar: '/assets/images/m7.jpg', name: 'Андрей', text: 'Друзья, последний день акции, не упустите шанс!' },
    { avatar: '/assets/images/w8.jpg', name: 'Светлана', text: 'Андрей, правда последний? Надо срочно участвовать!' },
    { avatar: '/assets/images/m6.jpg', name: 'Сергей', text: 'Всем советую не тормозить, количество призов ограничено!' },
  ],

  // 17. Павел выиграл сертификат → Юлия радуется
  [
    { avatar: '/assets/images/m8.jpg', name: 'Павел', text: 'У меня получилось! Выиграл сертификат OZON на 6000!' },
    { avatar: '/assets/images/w9.jpg', name: 'Юлия', text: 'Павел, поздравляю! Я тоже хочу сертификат!' },
    { avatar: '/assets/images/m8.jpg', name: 'Павел', text: 'Юлия, крути, у тебя тоже получится!' },
  ],

  // 18. Макс пробует ещё раз → Анна поддерживает
  [
    { avatar: '/assets/images/m5.jpg', name: 'Макс Подкутин', text: 'Ладно, попробую ещё раз, может повезёт 🤷‍♂️' },
    { avatar: '/assets/images/w6.jpg', name: 'Анна', text: 'Макс, верю в тебя! 💪' },
  ],

  // 19. Мария выиграла 315к — ажиотаж
  [
    { avatar: '/assets/images/w7.jpg', name: 'Мария', text: 'Ого, я только что выиграла 315 000!!! Это правда?!' },
    { avatar: '/assets/images/m1.jpg', name: 'Олег', text: 'Мария, да, я тоже не верил пока деньги на карту не пришли!' },
    { avatar: '/assets/images/w4.jpg', name: 'Маргарита', text: 'Везёт вам, мне только скидка выпала 😅' },
    { avatar: '/assets/images/m9.jpg', name: 'Виктор', text: 'Маргарита, скидка тоже неплохо, используйте!' },
  ],

  // 20. Маргарита выиграла → радость
  [
    { avatar: '/assets/images/w4.jpg', name: 'Маргарита', text: 'Большое спасибо за чудесную акцию! Выиграла 72 000 руб. Вывела на сбербанк, деньги уже на карточке 🎉' },
    { avatar: '/assets/images/m2.jpg', name: 'Дмитрий', text: 'Маргарита, поздравляю! 🎊' },
    { avatar: '/assets/images/w3.jpg', name: 'Ольга Ефремова', text: 'Вот это везение! Поздравляем!' },
  ],

  // 21. Как долго идёт акция?
  [
    { avatar: '/assets/images/m8.jpg', name: 'Павел', text: 'Кто-нибудь знает, как долго ещё будет идти акция?' },
    { avatar: '/assets/images/w9.jpg', name: 'Юлия', text: 'Павел, я слышала до конца недели, потом всё закроют' },
    { avatar: '/assets/images/m3.jpg', name: 'Алексей', text: 'Народ, оператор быстро отвечает, не переживайте, успеете!' },
  ],

  // 22. Дмитрий выиграл
  [
    { avatar: '/assets/images/m2.jpg', name: 'Дмитрий', text: 'Только что получил выигрыш! Всё честно!' },
    { avatar: '/assets/images/w2.jpg', name: 'Наталья', text: 'Дмитрий, сколько если не секрет?' },
    { avatar: '/assets/images/m2.jpg', name: 'Дмитрий', text: 'Наталья, 38 000, уже на счёте 😊' },
  ],
]

// For backward compat: flat pool from all threads (used if needed)
export const chatMessagePool = chatThreads.flat()
