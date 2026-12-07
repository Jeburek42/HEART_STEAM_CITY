window.STORY_TEXT = `
[meta]
title = "Сердце Механии"
projectId = heart-of-mehania
startScene = sc01
lang = ru
mode = debug
autosave = true
transition = fade
transitionMs = 220
engine.gameSandbox = strict
aboutEnabled = true
aboutTitle = "Сердце Механии"
aboutText = "Стимпанк-детективная визуальная новелла.[br]Нелинейный детектив: 59 сюжетных сцен, разные маршруты и четыре концовки.[br]Замените прозрачные заглушки в assets/backgrounds и assets/characters своими иллюстрациями."

[bg]
city file=assets/backgrounds/bg_city.png
mayor_office file=assets/backgrounds/bg_mayor.png
engine_room file=assets/backgrounds/bg_engine.png
workshop file=assets/backgrounds/bg_workshop.png
club file=assets/backgrounds/bg_club.png
club_room file=assets/backgrounds/bg_club_room.png
pawnshop file=assets/backgrounds/bg_pawn.png
corporation file=assets/backgrounds/bg_office.png
tea_salon file=assets/backgrounds/bg_tea.png
tea_cellar file=assets/backgrounds/bg_tea_cellar.png
tea_corridor file=assets/backgrounds/bg_tea_corridor.png
mansion_gate file=assets/backgrounds/bg_mansion_gate.png
mansion_hall file=assets/backgrounds/bg_mansion_hall.png
mansion_study file=assets/backgrounds/bg_mansion_study.png
vault_room file=assets/backgrounds/bg_vault.png
council_hall file=assets/backgrounds/bg_council.png
city_smoke file=assets/backgrounds/bg_city_smoke.png
city_sunrise file=assets/backgrounds/bg_city_sunrise.png
city_archive file=assets/backgrounds/bg_city_archive.png
warehouse file=assets/backgrounds/bg_warehouse.png

[char]
arthur emotion=neutral file=assets/characters/arthur_neutral.png name="Артур Коппер" color=#D8B16A
arthur emotion=angry file=assets/characters/arthur_angry.png
arthur emotion=surprised file=assets/characters/arthur_surprised.png
arthur emotion=happy file=assets/characters/arthur_happy.png
penny emotion=neutral file=assets/characters/penny_neutral.png name="Пенни" color=#E6B65C
penny emotion=angry file=assets/characters/penny_angry.png
penny emotion=surprised file=assets/characters/penny_surprised.png
penny emotion=happy file=assets/characters/penny_happy.png
mayor emotion=neutral file=assets/characters/mayor_neutral.png name="Мэр Вандербильт" color=#C7A47B
mayor emotion=angry file=assets/characters/mayor_angry.png
mayor emotion=surprised file=assets/characters/mayor_surprised.png
mayor emotion=happy file=assets/characters/mayor_happy.png
professor emotion=neutral file=assets/characters/professor_neutral.png name="Профессор Стерлинг" color=#B9C7C8
professor emotion=angry file=assets/characters/professor_angry.png
professor emotion=surprised file=assets/characters/professor_surprised.png
professor emotion=happy file=assets/characters/professor_happy.png
grime emotion=neutral file=assets/characters/grime_neutral.png name="Алистер Грайм" color=#C5B18A
grime emotion=angry file=assets/characters/grime_angry.png
grime emotion=surprised file=assets/characters/grime_surprised.png
grime emotion=happy file=assets/characters/grime_happy.png
don emotion=neutral file=assets/characters/don_neutral.png name="Дон Корнелиус" color=#D49A72
don emotion=angry file=assets/characters/don_angry.png
don emotion=surprised file=assets/characters/don_surprised.png
don emotion=happy file=assets/characters/don_happy.png
harry emotion=neutral file=assets/characters/harry_neutral.png name="Гарри «Шестерёнка»" color=#B6C7D9
harry emotion=angry file=assets/characters/harry_angry.png
harry emotion=surprised file=assets/characters/harry_surprised.png
harry emotion=happy file=assets/characters/harry_happy.png
ziva emotion=neutral file=assets/characters/ziva_neutral.png name="Мадам Зива" color=#D9A4C9
ziva emotion=angry file=assets/characters/ziva_angry.png
ziva emotion=surprised file=assets/characters/ziva_surprised.png
ziva emotion=happy file=assets/characters/ziva_happy.png
thomas emotion=neutral file=assets/characters/thomas_neutral.png name="Инспектор Томас" color=#9DB7A0
thomas emotion=angry file=assets/characters/thomas_angry.png
thomas emotion=surprised file=assets/characters/thomas_surprised.png
thomas emotion=happy file=assets/characters/thomas_happy.png

[var]
penny = false
time = 48
evidence = 0
professor_trust = 0
harry_trust = 0
ziva_trust = 0
don_respect = 0
mayor_trust = 0
thomas_help = false
rod_found = false
documents_found = false
grime_exposed = false
future_plan = ""
receipt_found = false
harry_statement = false
corporate_docs = false
don_testimony = false
mansion_docs = false
vault_clue = false
professor_report = false
secret_trap = false
address_known = false
investigation_route = ""
council_support = ""
ending = 0
club_hint = false
archive_key = false
shipping_mark = false
harry_protected = false
public_support = false
engine_backup = false
route_token = false
public_record = false
clock_insight = false
code_fragment = false
coal_schedule = false
alliance = false
independent_proof = false

[scene]
scene sc01
bg city
hide all
show arthur neutral
"Стим-Сити — город, который никогда не спит. Паровые экипажи движутся по рельсам, фабрики работают благодаря Центральному Двигателю, а жители верят, что будущее уже наступило."
arthur: "По крайней мере, так было до сегодняшнего утра."
"Меня зовут Артур Коппер. Я частный детектив. Обычно мои дела куда скромнее, чем судьба целого города."
"За несколько часов до этого…"
goto sc02

scene sc02
bg mayor_office
hide all
show mayor angry
mayor: "Детектив Коппер! Этой ночью из Центрального Двигателя исчез Эфирный Стержень!"
show arthur surprised
arthur: "Система безопасности не заметила проникновения?"
show mayor neutral
mayor: "Ни взлома, ни повреждений. Тот, кто это сделал, знал устройство установки."
show arthur neutral
arthur: "Сколько у нас времени?"
show mayor angry
mayor: "Сорок восемь часов. Потом Двигатель остановится, и мне придётся подписать контракт с Угольной корпорацией."
arthur: "Кому выгодно исчезновение Стержня?"
show mayor neutral
mayor: "Я не хочу обвинять без доказательств. Найдите Стержень и выясните, кто стоит за этим."
goto sc03

scene sc03
bg engine_room
hide all
show professor neutral
professor: "Осторожнее с энергетическими трубками. Даже без Стержня контуры сохраняют остаточный заряд."
show penny happy
penny: "Вы детектив Коппер? Я Пенни. Помогаю профессору удерживать систему."
show arthur neutral
arthur: "Мне понадобится помощь. Кто отправится со мной?"
show professor neutral
professor: "Пенни знает механизмы лучше многих инженеров."
"ВЫБОР 1. Взять Пенни или оставить её?"
menu
choice "Взять Пенни с собой"
  set penny = true
  set time = 48
  set professor_trust = professor_trust + 1
  show penny happy
  penny: "Наконец-то! Я готова."
  show arthur happy
  arthur: "Тогда держись рядом."
  goto sc04
choice "Оставить Пенни с профессором"
  set penny = false
  set time = 60
  set professor_trust = professor_trust + 1
  show arthur neutral
  arthur: "Здесь ты нужнее. Помоги профессору удержать Двигатель."
  show professor happy
  professor: "С её помощью мы выиграем дополнительные двенадцать часов."
  show penny neutral
  penny: "Понимаю. Удачи вам."
  goto sc04
end

scene sc04
bg workshop
hide all
show arthur neutral
arthur: "Защитный корпус не повреждён. Стержень извлекли штатным способом."
show professor neutral
professor: "Для этого требовалась оригинальная перфокарта доступа. Она лежала в моей сумке."
arthur: "Где сейчас сумка?"
show professor surprised
professor: "Я… не могу её найти."
if penny == true
  show penny neutral
  penny: "На креплении следы неправильного извлечения карты. Преступник торопился."
else
  show arthur neutral
  arthur: "На креплении следы. Преступник торопился."
end
goto sc05

scene sc05
bg workshop
hide all
show professor neutral
professor: "Теперь вспомнил! Вчера я посещал Клуб изобретателей. Возможно, сумку оставил там."
show arthur neutral
arthur: "Это наша первая зацепка."
"ВЫБОР 2. Как отреагировать на профессора?"
menu
choice "Поддержать профессора"
  set professor_trust = professor_trust + 1
  arthur: "Не переживайте. Мы найдём способ восстановить доступ."
  show professor happy
  professor: "Спасибо. Я подготовлю технические сведения."
  goto sc06
choice "Потребовать подробный отчёт"
  set professor_trust = professor_trust - 1
  show arthur angry
  arthur: "Вы потеряли ключ к главной установке. Мне нужны все подробности."
  show professor neutral
  professor: "Я запишу всё, что помню."
  goto sc06
end

scene sc06
set time = time - 2
bg city
hide all
show arthur neutral
"Артур направляется к Клубу изобретателей."
arthur: "Если сумка действительно осталась в клубе, кто-нибудь должен был её заметить."
if penny == true
  show penny happy
  penny: "Я там бывала! У них целая коллекция старых автоматов."
else
  "Профессор остался с Пенни. Надеюсь, они удержат Двигатель до моего возвращения."
end
"Осталось времени: {time} часов."
goto extra_club_arrival

scene sc07
bg club
hide all
show ziva happy
ziva: "Детектив Коппер! Чем обязана?"
show arthur neutral
arthur: "Я ищу сумку профессора Стерлинга."
show ziva neutral
ziva: "Он вчера действительно был здесь. Но я не раздаю информацию бесплатно."
show arthur neutral
arthur: "Чего вы хотите?"
show ziva happy
ziva: "Решите мою загадку — и я расскажу, что знаю."
if penny == true
  show penny happy
  penny: "О, загадки! Давайте быстрее."
end
goto sc08

scene sc08
bg club
hide all
show ziva happy
ziva: "Что движется, но не имеет ног? Что заставляет другие части работать, хотя само остаётся на месте?"
"ВЫБОР 3. Ответить на загадку"
menu
choice "Ответить: шестерня"
  set ziva_trust = ziva_trust + 1
  show arthur happy
  arthur: "Шестерня."
  show ziva happy
  ziva: "Верно! Вы сообразительнее, чем кажетесь."
  goto sc08b
choice "Попросить подсказку"
  show arthur neutral
  arthur: "Дайте хотя бы небольшую подсказку."
  ziva: "Посмотрите на экспонаты вокруг."
  show arthur neutral
  arthur: "Шестерня."
  goto sc08b
choice "Отказаться от загадки"
  set ziva_trust = ziva_trust - 1
  show arthur neutral
  arthur: "У меня нет времени на игры."
  show ziva angry
  ziva: "Как скучно. Но я всё же кое-что расскажу."
  goto sc08b
end

scene sc08b
bg club
hide all
show ziva neutral
ziva: "После визита профессора один посетитель долго расспрашивал о старых перфокартах. В служебной комнате осталась квитанция."
show arthur neutral
arthur: "Этого достаточно, чтобы начать."
goto sc09

scene sc09
bg club_room
hide all
show arthur neutral
"Сумки нет. На столе лежит квитанция ломбарда."
"ВЫБОР 4. Что осмотреть?"
menu
choice "Осмотреть квитанцию"
  if receipt_found == false
    set receipt_found = true
    set evidence = evidence + 1
  end
  arthur: "Квитанция оформлена вчера вечером. Предмет — кожаная сумка с металлической застёжкой."
  show arthur surprised
  arthur: "Значит, сумку сдали в ломбард."
  if penny == true
    show penny surprised
    penny: "Номер сделки поможет найти запись в журнале."
  end
  goto sc10
choice "Осмотреть письменный стол"
  arthur: "Только старые записи клуба. Квитанцию я не заметил."
  goto sc10
end

scene sc10
set time = time - 4
bg pawnshop
hide all
show arthur neutral
arthur: "Мне нужна информация о кожаной сумке, которую принесли вчера."
"Владелец ломбарда: «Почему я должен помогать вам?»"
"ВЫБОР 5. Как получить информацию?"
menu
choice "Показать удостоверение"
  arthur: "Я расследую исчезновение имущества Центрального Двигателя."
  "Владелец ломбарда: «Тогда это серьёзно. Сейчас посмотрю журнал»."
  goto sc10b
choice "Предложить деньги"
  arthur: "Я заплачу за сведения."
  "Владелец ломбарда: «Вот это деловой подход»."
  goto sc10b
choice "Надавить на владельца"
  show arthur angry
  arthur: "Лучше расскажите сейчас. Не заставляйте меня выяснять, почему вы молчите."
  "Владелец ломбарда нехотя открывает журнал."
  goto sc10b
end

scene sc10b
bg pawnshop
hide all
show arthur neutral
"Владелец ломбарда сообщает: сумку выкупил человек, связанный с синдикатом «Паровые Триады»."
arthur: "Следующая остановка — люди Дона Корнелиуса."
if receipt_found == true
  "Номер сделки на квитанции совпадает с записью в журнале."
end
set time = time - 2
"Осталось времени: {time} часов."
goto extra_crossroads

scene sc11
bg city
hide all
show arthur neutral
arthur: "Теперь у меня есть направление. Но прежде чем идти к Дону, стоит собрать сведения о Грайме и его связях."
"ВЫБОР 6. Какой путь выбрать?"
menu
choice "Посетить Угольную корпорацию"
  set investigation_route = "corporation"
  arthur: "Документы Грайма могут рассказать больше, чем он сам."
  goto extra_route_entry
choice "Обратиться к мэру и Гвардии"
  set investigation_route = "mayor"
  set mayor_trust = mayor_trust + 1
  arthur: "Мэр должен знать, где искать следы в городских контрактах."
  goto extra_route_entry
choice "Начать самостоятельный поиск"
  set investigation_route = "independent"
  arthur: "Не хочу предупреждать Грайма. Проверю грузовые маршруты."
  goto extra_route_entry
end

scene sc12
if investigation_route == "corporation"
  bg corporation
  hide all
  show arthur neutral
  "В приёмной корпорации Артур встречает секретаря Гарри."
  show harry surprised
  harry: "Ой! Детектив? Вы к барону?"
  show arthur neutral
  arthur: "Мне нужна помощь человека, который отвечает за документы и поставки."
  "ВЫБОР 7. Как поговорить с Гарри?"
  menu
  choice "Вежливо попросить о встрече"
    set harry_trust = harry_trust + 1
    show harry happy
    harry: "Если это недолго, я попробую помочь."
    goto sc13
  choice "Потребовать прохода"
    set harry_trust = harry_trust - 1
    show harry angry
    harry: "Я не могу просто так пропустить вас!"
    goto sc13
  choice "Спросить о финансовых документах"
    set harry_trust = harry_trust + 1
    show harry surprised
    harry: "Почему вы спрашиваете именно об этом?"
    goto sc13
  end
elif investigation_route == "mayor"
  bg mayor_office
  hide all
  show mayor neutral
  mayor: "Детектив, вам нужна официальная поддержка?"
  show arthur neutral
  arthur: "Мне нужен доступ к городским контрактам и записям о перевозках."
  show mayor neutral
  mayor: "Томас, подойдите!"
  show thomas happy
  thomas: "Инспектор Томас к вашим услугам!"
  "ВЫБОР 7. Как использовать помощь Томаса?"
  menu
  choice "Попросить официальное сопровождение"
    set thomas_help = true
    set mayor_trust = mayor_trust + 1
    thomas: "Отлично! Я люблю официальные поручения."
    goto sc13
  choice "Попросить только сведения из реестров"
    thomas: "Как скажете. Я подготовлю записи."
    goto sc13
  choice "Отказаться от помощи"
    set mayor_trust = mayor_trust - 1
    arthur: "Я предпочитаю работать самостоятельно."
    goto sc13
  end
else
  bg warehouse
  hide all
  show arthur neutral
  "Артур приходит на старый грузовой склад. Внутри остались ящики, тележки и накладные."
  arthur: "Если Стержень перевозили, должны остаться записи о грузе."
  if penny == true
    show penny neutral
    penny: "Некоторые контейнеры перевозили со специальными амортизаторами."
  else
    "На полу видны следы тяжёлой тележки."
  end
  "ВЫБОР 7. Как искать сведения?"
  menu
  choice "Изучить накладные"
    if corporate_docs == false
      set corporate_docs = true
      set documents_found = true
      set evidence = evidence + 1
    end
    "Артур находит транспортную накладную, связанную с Угольной корпорацией."
    goto sc13
  choice "Проследить следы тележки"
    set investigation_route = "independent_route_known"
    "Артур определяет направление движения груза, но не получает документа."
    goto sc13
  choice "Осмотреть контейнеры"
    if penny == true
      show penny surprised
      penny: "На контейнере маркировка корпорации!"
    else
      "Артур находит только частичный знак перевозчика."
    end
    goto sc13
  end
end

scene sc13
if investigation_route == "corporation"
  bg corporation
  hide all
  show grime happy
  grime: "Детектив Коппер. Какая неожиданная честь."
  show arthur neutral
  arthur: "Я расследую исчезновение Эфирного Стержня."
  show grime neutral
  grime: "Корпорация не имеет к этому отношения."
  show arthur neutral
  arthur: "Почему ваши люди интересовались перфокартами профессора?"
  show grime neutral
  grime: "Любопытство сотрудников не является преступлением."
  show harry surprised
  harry: "Барон, я…"
  show grime angry
  grime: "Гарри, займитесь своими обязанностями."
  "ВЫБОР 8. Как вести разговор?"
  menu
  choice "Обсудить Центральный Двигатель"
    show arthur neutral
    arthur: "Вы давно добивались контракта на энергоснабжение города?"
    grime: "Любая корпорация стремится к развитию."
    goto sc14
  choice "Спросить о синдикате"
    arthur: "Ваша корпорация сотрудничает с людьми Дона Корнелиуса?"
    show grime surprised
    grime: "Не понимаю, о ком вы говорите."
    goto sc14
  choice "Попросить финансовые документы"
    if harry_trust >= 1
      set harry_trust = harry_trust + 1
      set harry_statement = true
      show harry happy
      harry: "Я могу подготовить отчёты и подтвердить, что видел распоряжения о перевозке."
    else
      show harry neutral
      harry: "Простите. Я не могу рисковать работой."
    end
    goto sc14
  end
elif investigation_route == "mayor"
  bg city_archive
  hide all
  show thomas neutral
  thomas: "Вот реестр контрактов. Тут всё записано по датам."
  show arthur neutral
  arthur: "Кто запрашивал изменения в поставках топлива?"
  show thomas surprised
  thomas: "Представитель Грайма запросил ускоренное согласование контракта."
  "ВЫБОР 8. Что проверить?"
  menu
  choice "Запросить копию контракта"
    if corporate_docs == false
      set corporate_docs = true
      set documents_found = true
      set evidence = evidence + 1
    end
    "Артур получает копию городского запроса."
    goto sc14
  choice "Проверить даты поставок"
    set mayor_trust = mayor_trust + 1
    "Дата изменения графика поставок совпадает с исчезновением Стержня."
    goto sc14
  choice "Проверить подписи"
    "Запрос оформлялся через посредника, но связь с Граймом пока не доказана."
    goto sc14
  end
else
  bg warehouse
  hide all
  show arthur neutral
  arthur: "Одна перевозка оформлена необычно. Груз был особенным."
  "ВЫБОР 8. Что делать с найденными сведениями?"
  menu
  choice "Снять копии накладных"
    if corporate_docs == false
      set corporate_docs = true
      set documents_found = true
      set evidence = evidence + 1
    end
    "Артур сохраняет копии транспортных документов."
    goto sc14
  choice "Проследить маршрут"
    set investigation_route = "independent_route_known"
    "Маршрут ведёт за город, но точного адреса пока нет."
    goto sc14
  choice "Проверить перевозчика"
    set don_respect = don_respect + 1
    "Перевозчик работал через людей Дона Корнелиуса."
    goto sc14
  end
end

scene sc14
if investigation_route == "corporation"
  bg corporation
  hide all
  show arthur neutral
  "Артур получает доступ к финансовому отчёту: платежи проходили через посредников, связанных с поставками угля."
  "ВЫБОР 9. Что сделать с документами?"
  menu
  choice "Снять копии и забрать подтверждения"
    if corporate_docs == false
      set corporate_docs = true
      set documents_found = true
      set evidence = evidence + 1
    end
    arthur: "Теперь у меня есть документ для городского совета."
    goto sc14b
  choice "Запомнить номера документов"
    arthur: "Номера запомню, но без копий это лишь зацепка."
    goto sc14b
  choice "Уйти без улик"
    arthur: "Не стоит рисковать ради неполной информации."
    goto sc14b
  end
elif investigation_route == "mayor"
  bg city_archive
  hide all
  show arthur neutral
  "Артур получает копию городского запроса на изменение поставок."
  "ВЫБОР 9. Как поступить?"
  menu
  choice "Забрать копию контракта"
    if corporate_docs == false
      set corporate_docs = true
      set documents_found = true
      set evidence = evidence + 1
    end
    set mayor_trust = mayor_trust + 1
    goto sc14b
  choice "Записать номера контрактов"
    arthur: "Это зацепка, но не полноценная улика."
    goto sc14b
  choice "Передать документы мэру"
    set mayor_trust = mayor_trust + 1
    show mayor happy
    mayor: "Я сохраню копии и выступлю свидетелем, если потребуется."
    goto sc14b
  end
else
  bg warehouse
  hide all
  show arthur neutral
  "Артур собирает сведения о перевозке необычного контейнера."
  "ВЫБОР 9. Что сделать?"
  menu
  choice "Забрать копии накладных"
    if corporate_docs == false
      set corporate_docs = true
      set documents_found = true
      set evidence = evidence + 1
    end
    arthur: "Теперь у меня есть подтверждение перевозки."
    goto sc14b
  choice "Запомнить направление перевозки"
    set investigation_route = "independent_route_known"
    arthur: "Маршрут ведёт за город, но точного адреса нет."
    goto sc14b
  choice "Оставить документы на месте"
    arthur: "Пока не буду ничего трогать."
    goto sc14b
  end
end

scene sc14b
show arthur neutral
arthur: "Теперь у меня есть часть картины. Но без людей Дона я вряд ли узнаю, куда делся сам Стержень."
set time = time - 4
"Осталось времени: {time} часов."
goto extra_route_result

scene sc15
bg tea_salon
hide all
show don happy
don: "Детектив Коппер. Не каждый день ко мне заглядывают люди вашей профессии."
show arthur neutral
arthur: "Мне сказали, что ваши люди выкупили сумку профессора Стерлинга."
show don neutral
don: "Возможно. А возможно, кто-то просто использовал имя моего синдиката."
arthur: "Мне нужен Эфирный Стержень."
don: "Тогда нам есть о чём поговорить."
if penny == true
  show penny neutral
  penny: "Похоже, он знает больше, чем говорит."
  show don happy
  don: "У вашей спутницы острый взгляд."
end
goto extra_don_preparation

scene sc16
bg tea_salon
hide all
show don neutral
don: "Вы хотите получить сведения. Я хочу понять, что могу получить взамен."
"ВЫБОР 10. Как вести переговоры?"
menu
choice "Предложить взаимовыгодную сделку"
  set don_respect = don_respect + 1
  show arthur neutral
  arthur: "Мне нужны сведения, а вам — спокойствие. Это может быть выгодно обоим."
  show don happy
  don: "Разумно. Продолжайте."
  goto sc17
choice "Показать копии документов"
  if documents_found == true
    set don_respect = don_respect + 1
    show arthur neutral
    arthur: "У меня есть документы, которые могут заинтересовать городские власти."
    show don surprised
    don: "Вы подготовились лучше, чем я ожидал."
  else
    set don_respect = don_respect - 1
    show don angry
    don: "Вы пришли ко мне с пустыми руками?"
  end
  goto sc17
choice "Угрожать Гвардией"
  set don_respect = don_respect - 2
  show arthur angry
  arthur: "Я могу привести сюда Гвардию и устроить проверку."
  show don angry
  don: "Не стоит путать разговор с угрозами, детектив."
  goto sc17
end

scene sc17
set time = time - 3
"Осталось времени: {time} часов."
bg tea_salon
hide all
show don neutral
don: "Вы хотите получить адрес или предпочитаете продолжить разговор в другом месте?"
"ВЫБОР 11. Последнее решение"
menu
choice "Подтвердить сделку"
  if don_respect >= 0
    set don_testimony = true
    set evidence = evidence + 1
    set address_known = true
    set don_respect = don_respect + 1
    show arthur neutral
    arthur: "Я выполню свою часть. Вы расскажете всё, что знаете."
    show don happy
    don: "Стержень находится в загородном поместье. Его доставили туда люди Грайма."
    goto sc20
  elif documents_found == true
    set don_testimony = true
    set evidence = evidence + 1
    set address_known = true
    show don happy
    don: "Хорошо. Стержень находится в загородном поместье."
    goto sc20
  else
    "Дон не принимает предложение: условий сделки недостаточно."
    goto sc18
  end
choice "Обвинить Дона и угрожать"
  set don_respect = don_respect - 2
  show arthur angry
  arthur: "Хватит притворяться. Вы знаете, где Стержень."
  show don angry
  don: "Вы совершаете ошибку, детектив."
  goto sc18
choice "Блефовать Гвардией"
  if evidence >= 2
    if don_respect >= 0
      set don_testimony = true
      set evidence = evidence + 1
      set address_known = true
      show arthur neutral
      arthur: "У меня достаточно материалов, чтобы Гвардия заинтересовалась вашими делами."
      show don neutral
      don: "Вы умеете выбирать слова. Я расскажу, что знаю."
      goto sc20
    else
      goto sc18
    end
  else
    goto sc18
  end
end

scene sc18
bg tea_cellar
hide all
show arthur angry
arthur: "Похоже, переговоры закончились."
show arthur neutral
arthur: "Дверь заперта. Замок механический."
if penny == true
  show penny surprised
  penny: "Артур! Я заметила, что вы задержались, и нашла служебный вход."
  show penny neutral
  penny: "Старый механизм. Дайте мне минуту."
  "Пенни освобождает Артура кусачками и небольшим инструментом."
  show arthur happy
  arthur: "Отличная работа."
  show penny happy
  penny: "Я же говорила, что от меня будет польза."
  goto sc19
else
  "Пенни осталась у профессора. Артур остаётся один."
  arthur: "Никого. Придётся ждать."
  set secret_trap = true
  set time = 0
  arthur: "Похоже, я недооценил ситуацию. И теперь у меня не осталось времени."
  goto sc29
end

scene sc19
bg tea_corridor
hide all
show arthur neutral
arthur: "Нужно уходить. Дон не даст нам второго шанса."
show penny neutral
penny: "Я нашла выход через служебный коридор. Но адреса поместья у нас нет."
show arthur neutral
arthur: "Значит, вернёмся к Двигателю и подумаем, что делать дальше."
show penny happy
penny: "Я помогу профессору. Вместе найдём способ восстановить систему."
goto sc26

scene sc20
bg tea_salon
hide all
show don neutral
don: "Грайм использовал посредника, чтобы получить оригинальную перфокарту."
show arthur neutral
arthur: "А Стержень?"
show don neutral
don: "Его перевезли в загородное поместье. Там есть бронированный сейф."
show arthur surprised
arthur: "Вы знаете адрес?"
show don happy
don: "Конечно. Я не люблю, когда мной пользуются."
set address_known = true
if penny == true
  show penny neutral
  penny: "Значит, нам понадобится открыть сейф."
end
"Осталось времени: {time} часов."
goto extra_mansion_approach

scene sc21
bg mansion_gate
hide all
show arthur neutral
arthur: "Вот и поместье. Теперь главное — попасть внутрь, не подняв тревогу."
if penny == false
  if thomas_help == true
    show thomas happy
    thomas: "Я могу отвлечь охрану жетоном Гвардии."
  end
end
"ВЫБОР 12. Как проникнуть в поместье?"
menu
choice "Скрытно проникнуть"
  if penny == true
    show penny happy
    penny: "Замок старый. Сейчас открою."
  elif thomas_help == true
    show thomas happy
    thomas: "Я отвлеку охрану. Проходите!"
  else
    "Артур выбирает момент, когда ворота остаются без присмотра."
  end
  goto sc22
choice "Войти через главный вход"
  if harry_trust >= 1
    "Охрана пропускает Артура после проверки: секретарь корпорации подтвердил его визит."
  elif mayor_trust >= 1
    "Официальные бумаги мэра помогают пройти внутрь."
  else
    "Охрана задерживает Артура для проверки, но после короткого разговора он проходит внутрь. Скрытность потеряна."
  end
  goto sc22
end

scene sc22
set time = time - 2
"Осталось времени: {time} часов."
bg mansion_hall
hide all
show arthur neutral
arthur: "Здесь всё говорит о богатстве. Но некоторые детали выглядят слишком тщательно спрятанными."
"ВЫБОР 13. Что делать?"
menu
choice "Сразу направиться в кабинет"
  "Артур не получает дополнительной подсказки."
  goto extra_mansion_gallery
choice "Осмотреть холл и портреты"
  set vault_clue = true
  arthur: "На портрете необычная последовательность символов. Возможно, она связана с кодом сейфа."
  if penny == true
    show penny surprised
    penny: "На рамке есть маленькая отметка. Её оставили специально."
  end
  goto extra_mansion_gallery
end

scene sc23
bg mansion_study
hide all
show arthur neutral
arthur: "Если Грайм скрывает что-то важное, это должно быть здесь."
"ВЫБОР 14. Что осмотреть?"
menu
choice "Письменный стол"
  if mansion_docs == false
    set mansion_docs = true
    set documents_found = true
    set evidence = evidence + 1
  end
  arthur: "Здесь финансовые документы о поставках угля."
  goto sc24
choice "Книжный шкаф"
  if mansion_docs == false
    set mansion_docs = true
    set documents_found = true
    set evidence = evidence + 1
  end
  set vault_clue = true
  arthur: "За книгами скрыта папка с записями о перевозке Стержня."
  goto sc24
choice "Портрет"
  set vault_clue = true
  arthur: "За рамой спрятана механическая подсказка к сейфу."
  if penny == true
    show penny happy
    penny: "Грайм любит прятать вещи на виду."
  end
  goto sc24
end

scene sc24
bg vault_room
hide all
show arthur neutral
arthur: "Вот где он спрятал Стержень."
"ВЫБОР 15. Как открыть сейф?"
menu
choice "Использовать найденную подсказку"
  if vault_clue == true
    set rod_found = true
    arthur: "Последовательность совпала. Получилось."
  else
    arthur: "Недостаточно информации. Не буду крутить диски наугад."
  end
  goto sc25
choice "Вывести код логически"
  if vault_clue == true
    set rod_found = true
    arthur: "Символы на замке повторяют порядок деталей на портрете. Код найден."
  else
    arthur: "Без подсказки слишком много комбинаций. Попытка не удалась."
  end
  goto sc25
choice "Поручить работу Пенни"
  if penny == true
    set rod_found = true
    show penny happy
    penny: "Оставьте это мне."
    "Пенни изучает механизм и открывает сейф инструментами."
  else
    arthur: "Некому поручить работу. Без подсказки сейф не открыть."
  end
  goto sc25
end

scene sc25
set time = time - 2
"Осталось времени: {time} часов."
bg mansion_study
hide all
if rod_found == true
  show arthur happy
  arthur: "Вот он. Теперь осталось забрать документы и вернуться к профессору."
else
  show arthur neutral
  arthur: "Сейф остался закрыт. Придётся возвращаться без Стержня."
end
"ВЫБОР 16. Что забрать?"
menu
choice "Стержень и все документы"
  if rod_found == true
    "Артур забирает Эфирный Стержень."
  end
  if mansion_docs == false
    set mansion_docs = true
    set documents_found = true
    set evidence = evidence + 1
  end
  "Артур забирает документы о поставках угля."
  goto extra_return_route
choice "Только Стержень"
  arthur: "Сейчас важнее вернуть Стержень. Документы останутся здесь."
  goto extra_return_route
choice "Сначала документы"
  if mansion_docs == false
    set mansion_docs = true
    set documents_found = true
    set evidence = evidence + 1
  end
  arthur: "Эти записи могут стать важным доказательством."
  if rod_found == true
    "Артур также забирает Стержень."
  end
  goto extra_return_route
end

scene sc26
bg engine_room
hide all
show professor surprised
professor: "Детектив! Вы вернулись! Скажите, что-нибудь удалось узнать?"
if rod_found == true
  show arthur happy
  arthur: "Я нашёл Стержень."
  show professor happy
  professor: "Невероятно! Я немедленно верну его в установку."
  "Профессор устанавливает Стержень. Центральный Двигатель начинает стабилизироваться."
else
  show arthur neutral
  arthur: "Пока нет. Но я собрал сведения, которые могут помочь."
  show professor neutral
  professor: "Тогда придётся искать другой способ стабилизации."
end
if penny == true
  show penny happy
  penny: "Я же говорила, что мы справимся!"
else
  show professor neutral
  professor: "Пенни всё это время помогала мне удерживать резервный контур. Благодаря ей у нас есть дополнительные часы."
end
"ВЫБОР 17. Что попросить у профессора?"
menu
choice "Подготовить техническое заключение"
  if professor_report == false
    set professor_report = true
    set evidence = evidence + 1
  end
  arthur: "Мне нужно официальное заключение о том, что произошло с Двигателем."
  show professor happy
  professor: "Я подготовлю расчёты и подтвержу, что извлечение Стержня требовало знания системы."
  goto extra_council_preparation
choice "Сосредоточиться на финансовых доказательствах"
  arthur: "Сейчас важнее документы и свидетели."
  show professor neutral
  professor: "Как пожелаете."
  goto extra_council_preparation
end

scene sc27
bg council_hall
hide all
show mayor neutral
mayor: "Мы собрались, чтобы выяснить обстоятельства исчезновения Эфирного Стержня."
show grime happy
grime: "Надеюсь, мы не станем превращать техническую неисправность в политическое представление."
show arthur neutral
arthur: "Это не неисправность. Стержень был извлечён намеренно."
show grime neutral
grime: "Серьёзное обвинение. Надеюсь, у вас есть доказательства."
"ВЫБОР 18. На чём строить выступление?"
menu
choice "Предъявить финансовые документы"
  if documents_found == true
    if corporate_docs == true
      set council_support = "financial"
      arthur: "Документы показывают связь между посредниками и Угольной корпорацией."
    else
      arthur: "У меня есть косвенные сведения, но не полноценные документы."
    end
  else
    arthur: "Пока у меня только косвенные сведения."
  end
  goto sc28
choice "Предъявить заключение профессора"
  if professor_report == true
    set council_support = "professor"
    show professor neutral
    professor: "Извлечение Стержня требовало знания внутренней системы и доступа к оригинальной перфокарте."
  else
    show professor neutral
    professor: "Я могу объяснить устройство Двигателя, но отдельное заключение не подготовлено."
  end
  goto sc28
choice "Вызвать Гарри как свидетеля"
  if harry_statement == true
    set council_support = "harry"
    show harry neutral
    harry: "Я видел документы, связанные с перевозкой. Мне приказали не задавать вопросов."
  else
    arthur: "Гарри не согласился выступить свидетелем. Я не стану выдавать предположения за показания."
  end
  goto sc28
end

scene sc28
bg council_hall
hide all
show grime angry
grime: "Вы пытаетесь связать обычные коммерческие операции с исчезновением Стержня!"
show arthur neutral
arthur: "Тогда давайте посмотрим на факты."
if evidence >= 3
  if documents_found == true
    if don_testimony == true
      set grime_exposed = true
    else
      set grime_exposed = false
    end
  else
    set grime_exposed = false
  end
else
  set grime_exposed = false
end
if grime_exposed == true
  arthur: "Документы подтверждают финансовые операции. Показания Дона объясняют перевозку. Технические сведения подтверждают, что преступник знал устройство Двигателя."
  show grime surprised
  grime: "Это… не доказывает, что я лично отдавал приказ!"
  show mayor angry
  mayor: "Барон, вы больше не сможете скрываться за контрактами."
else
  show grime happy
  grime: "Ваши обвинения не имеют достаточных оснований."
  show arthur neutral
  arthur: "Пока недостаточно. Но расследование не окончено."
end
"ВЫБОР 19. Какое решение предложить совету?"
menu
choice "Вернуть город к чистой энергетике"
  set council_support = "clean"
  arthur: "Город должен сохранить независимую энергетическую систему."
  goto sc29
choice "Временно заморозить контракт"
  set council_support = "freeze"
  arthur: "Нужно остановить подписание контракта до завершения проверки."
  goto sc29
choice "Провести независимую проверку документов"
  set council_support = "audit"
  arthur: "Пусть независимая комиссия установит, кто несёт ответственность."
  goto sc29
end

scene sc29
bg city
hide all
show arthur neutral
"Последний выбор определит позицию Артура, но не сможет изменить факты расследования."
"ВЫБОР 20. Каким Артур видит будущее города?"
menu
choice "Будущее чистой энергии"
  set future_plan = "clean_energy"
  arthur: "Стим-Сити должен развиваться благодаря собственным изобретениям."
  goto sc_check_ending
choice "Компромисс"
  set future_plan = "compromise"
  arthur: "Компромисс не должен становиться постоянной зависимостью."
  goto sc_check_ending
choice "Передать решение совету"
  set future_plan = "council"
  arthur: "Теперь решение должны принять те, кому жители доверили управление."
  goto sc_check_ending
choice "Отступить"
  set future_plan = "withdraw"
  arthur: "Я выполнил свою работу. Остальное — не в моей власти."
  goto sc_check_ending
end


scene extra_club_arrival
bg club
hide all
show arthur neutral
arthur: "В клубе изобретателей важны не только загадки, но и репутация. Как начать разговор?"
menu
choice "Внимательно изучить выставку"
  set club_hint = true
  show arthur happy
  arthur: "У стенда с перфокартами заметны свежие следы перестановки. Зива наверняка знает, почему."
  goto extra_club_display
choice "Сначала поговорить с Зивой"
  set ziva_trust = ziva_trust + 1
  arthur: "Вежливость иногда открывает больше дверей, чем удостоверение."
  goto extra_club_gossip
end

scene extra_club_display
bg club_room
hide all
show arthur neutral
arthur: "В журнале выставки кто-то исправил время передачи сумки. Подпись похожа на служебную пометку корпорации."
if penny == true
  show penny surprised
  penny: "Исправление сделано механическим штампом. Я запомню его рисунок."
  set shipping_mark = true
end
"Запись не является доказательством, но поможет сравнить документы позже."
goto path_club_clock

scene extra_club_gossip
bg club
hide all
show ziva happy
ziva: "Вчера один посетитель торопился так, словно за ним гнались собственные часы."
show arthur neutral
arthur: "Вы запомнили его имя?"
ziva: "Имени нет, зато на его папке была угольная печать. Впрочем, сначала заслужите мой ответ на загадку."
goto path_club_letters

scene extra_crossroads
bg city
hide all
show arthur neutral
arthur: "Ломбард дал направление, но не объяснил, кто распорядился перевозкой. Можно подготовиться к следующему шагу."
menu
choice "Сверить отметки с городским расписанием"
  goto extra_transport_clock
choice "Проверить, кто мог оформить сделку"
  goto extra_trade_ledger
end

scene extra_transport_clock
bg city_archive
hide all
show arthur neutral
arthur: "В расписании грузовых платформ есть ночной рейс с необычной остановкой у загородной линии."
set shipping_mark = true
if receipt_found == true
  arthur: "Номер рейса совпадает с цифрами на квитанции. Теперь цепочка выглядит убедительнее."
end
goto path_rail_platform

scene extra_trade_ledger
bg pawnshop
hide all
show arthur neutral
arthur: "Записи ломбарда подтверждают: покупатель действовал через посредника, а не от собственного имени."
if ziva_trust >= 1
  arthur: "Зива охотнее расскажет о посетителях, если я снова попрошу её о помощи."
  set club_hint = true
end
goto path_pawn_receipts

scene extra_route_entry
if investigation_route == "corporation"
  goto extra_corporation_brief
elif investigation_route == "mayor"
  goto extra_mayor_brief
else
  goto extra_independent_brief
end

scene extra_corporation_brief
bg corporation
hide all
show arthur neutral
arthur: "В приёмной Грайма лежит каталог редких шестерён. Гарри, кажется, коллекционирует их."
menu
choice "Объяснить Гарри, что его не обвиняют"
  set harry_trust = harry_trust + 1
  set harry_protected = true
  arthur: "Мне нужны факты, а не удобный виноватый."
  goto path_harry_gears
choice "Сразу перейти к деловым вопросам"
  arthur: "Начнём с дат и накладных."
end
  goto path_harry_gears

scene extra_mayor_brief
bg mayor_office
hide all
show mayor neutral
mayor: "Я могу дать разрешение на работу с архивом. Но каждую копию придётся зарегистрировать."
menu
choice "Оформить официальное разрешение"
  set archive_key = true
  set mayor_trust = mayor_trust + 1
  show mayor happy
  mayor: "Томас подготовит сопроводительную записку."
  goto path_archive_stamps
choice "Не привлекать лишнего внимания"
  show arthur neutral
  arthur: "Сначала посмотрю открытые записи."
end
  goto path_archive_stamps

scene extra_independent_brief
bg warehouse
hide all
show arthur neutral
arthur: "На складе два ряда контейнеров. Один помечен символом угля, другой — кодом хрупкого оборудования."
menu
choice "Сравнить номера контейнеров"
  set shipping_mark = true
  arthur: "Номера образуют цепочку перегрузок."
  goto path_warehouse_routes
choice "Составить карту колей"
  set club_hint = true
  arthur: "Один путь ведёт к загородной линии."
end
  goto path_warehouse_routes

scene extra_route_result
if investigation_route == "corporation"
  bg corporation
  hide all
  show harry neutral
  harry: "В отчётах есть строка, которой не должно быть. Я боюсь объяснять её при бароне."
  if harry_trust >= 1
    if harry_statement == false
      set evidence = evidence + 1
    end
    set harry_statement = true
    set harry_protected = true
    show harry happy
    harry: "Если вы не назовёте меня виновным, я выступлю на совете."
  end
elif investigation_route == "mayor"
  bg city_archive
  hide all
  show arthur neutral
  arthur: "Архив показывает, что заявку на уголь подали ещё до исчезновения Стержня."
  if archive_key == true
    set public_support = true
    arthur: "Заверенная копия пригодится на заседании совета."
  end
else
  bg warehouse
  hide all
  show arthur neutral
  arthur: "По отметкам на таре можно восстановить путь груза без помощи корпорации."
  if shipping_mark == true
    set address_known = true
    arthur: "Пока известен только район поместья, но не его точный адрес."
  end
end
goto sc15

scene extra_don_preparation
bg tea_salon
hide all
show arthur neutral
arthur: "Корнелиус ценит точность. Лучше выбрать тон беседы до того, как она станет серьёзной."
menu
choice "Начать с уважительного вопроса о перевозке"
  set don_respect = don_respect + 1
  arthur: "Я не стану приписывать вам чужие решения. Мне нужна правда."
  goto sc16
choice "Сразу потребовать сведения"
  set don_respect = don_respect - 1
  arthur: "Времени мало. Перейдём к делу."
end
  goto sc16

scene extra_mansion_approach
bg mansion_gate
hide all
show arthur neutral
arthur: "У ворот можно либо представить основания для проверки, либо изучить старую схему поместья."
menu
choice "Проверить документы перед входом"
  if harry_protected == true
    set vault_clue = true
    arthur: "Гарри оставил примечание: код сейфа связан с порядком портретов."
  elif archive_key == true
    set mayor_trust = mayor_trust + 1
    arthur: "Архивное разрешение помогает объяснить цель визита."
  else
    arthur: "Формальных оснований немного. Придётся действовать осторожно."
  end
  goto sc21
choice "Изучить схему старого крыла"
  set vault_clue = true
  arthur: "На плане кабинета отмечен необычный механизм возле портретной галереи."
end
  goto sc21

scene extra_mansion_gallery
bg mansion_hall
hide all
show arthur neutral
arthur: "Галерея устроена как головоломка: медные таблички под портретами показывают последовательность чисел."
menu
choice "Записать последовательность"
  set vault_clue = true
  arthur: "Теперь у меня есть ещё один способ открыть сейф."
  goto path_mansion_mechanism
choice "Не отвлекаться от поиска документов"
  if penny == true
    show penny neutral
    penny: "Я всё равно запомнила рисунок на раме."
  end
end
  goto path_mansion_mechanism

scene extra_return_route
bg city
hide all
show arthur neutral
arthur: "По дороге к Двигателю приходится решить, что важнее: скорость или подготовка к совету."
menu
choice "Сразу вернуться к профессору"
  set time = time + 1
  arthur: "Короткая дорога сэкономила час."
  goto path_engine_arrival
choice "Проверить целостность документов"
  if documents_found == true
    set public_support = true
    arthur: "Копии и даты совпадают. На заседании их будет легче защитить."
  else
    arthur: "Документов почти нет, но я аккуратно записал хронологию."
  end
end
  goto path_engine_arrival

scene extra_council_preparation
bg council_hall
hide all
show arthur neutral
arthur: "Перед заседанием нужно выбрать стратегию. Она повлияет на то, как совет воспримет собранные материалы."
menu
choice "Попросить мэра подтвердить процедуру"
  if mayor_trust >= 1
    set public_support = true
    show mayor happy
    mayor: "Я подтвержу законность расследования."
  else
    arthur: "Мэр предпочитает не делать заявлений до слушания."
  end
  goto path_council_hearing
choice "Сверить показания с документами"
  if harry_statement == true
    set public_support = true
    arthur: "Показания Гарри подтверждают последовательность распоряжений."
  elif professor_report == true
    set public_support = true
    arthur: "Техническое заключение объясняет, почему исчезновение не было случайностью."
  end
  goto path_council_hearing
end


scene path_club_clock
bg club_room
hide all
show arthur neutral
arthur: "Служебные часы клуба отстают ровно на семь минут. Это не поломка: стрелку кто-то переставил вручную."
if penny == true
  show penny surprised
  penny: "Смотрите, винт под циферблатом ещё блестит. Его недавно трогали!"
else
  show arthur surprised
  arthur: "Значит, время в журнале нельзя принимать на веру."
end
menu
choice "Записать поправку времени и проверить журнал"
  set clock_insight = true
  show arthur happy
  arthur: "Теперь можно восстановить порядок событий, не полагаясь на чужую память."
  goto path_club_exhibit
choice "Не задерживаться и искать свидетеля"
  show arthur neutral
  arthur: "Часы подождут. Возможно, Зива запомнила гостя."
  goto sc07
end

scene path_club_exhibit
bg club
hide all
show ziva surprised
ziva: "Вы заметили мои часы? Даже лучшие механизмы иногда нуждаются в поправке."
show arthur neutral
arthur: "А вот исправления в книге посетителей слишком точны для случайности."
show ziva happy
ziva: "Хорошо, детектив. Вы заслужили подсказку: тот посетитель интересовался не сумкой, а её застёжкой."
set ziva_trust = ziva_trust + 1
goto sc07

scene path_club_letters
bg club
hide all
show ziva neutral
ziva: "Вчера в клуб принесли приглашения с одинаковой печатью. Одно адресовали профессору, другое — человеку из корпорации."
show arthur surprised
arthur: "Кто-то заранее рассчитывал, что они окажутся в одном месте."
menu
choice "Попросить Зиву сохранить конверт"
  set club_hint = true
  set ziva_trust = ziva_trust + 1
  show ziva happy
  ziva: "Хорошо. Но на совете вы упомянете, что клуб помог расследованию."
  goto sc07
choice "Спросить, почему она молчала"
  set ziva_trust = ziva_trust - 1
  show ziva angry
  ziva: "Потому что вопросы задают по-разному, детектив!"
  goto sc07
end

scene path_rail_platform
bg warehouse
hide all
show arthur neutral
arthur: "На грузовой платформе сохранилась таблица отправлений. Два рейса значатся под одним номером."
if clock_insight == true
  show arthur happy
  arthur: "Поправка часов клуба объясняет разницу во времени. Один груз переоформили в пути."
  set independent_proof = true
else
  show arthur surprised
  arthur: "Возможно, это обычная ошибка. Но слишком уж удобная."
end
menu
choice "Сфотографировать табличку в записную книжку"
  set route_token = true
  goto sc11
choice "Проверить маршрут на карте"
  set shipping_mark = true
  goto sc11
end

scene path_pawn_receipts
bg pawnshop
hide all
show arthur neutral
arthur: "Номер сделки вписан другим почерком. Похоже, кто-то воспользовался готовым бланком."
if receipt_found == true
  show arthur happy
  arthur: "Оригинальная квитанция поможет сравнить записи."
else
  show arthur surprised
  arthur: "Жаль, что я не забрал квитанцию в клубе. Теперь остаются только косвенные признаки."
end
menu
choice "Составить перечень номеров сделок"
  set route_token = true
  goto sc11
choice "Не раскрывать свои догадки"
  set don_respect = don_respect + 1
  goto sc11
end

scene path_harry_gears
bg corporation
hide all
show harry neutral
harry: "У меня есть коллекция шестерён. Барон считает её пустой тратой времени."
show arthur neutral
arthur: "Вещи, которые кажутся пустяками, часто помогают понять человека."
menu
choice "Предложить сравнить детали с заводским каталогом"
  set harry_trust = harry_trust + 1
  set harry_protected = true
  show harry happy
  harry: "Спасибо! А знаете, в реестре поставок есть такой же каталожный номер..."
  set coal_schedule = true
  goto sc12
choice "Спросить только о графике перевозок"
  show harry surprised
  harry: "Почему вас интересует именно эта неделя?"
  goto sc12
end

scene path_archive_stamps
bg city_archive
hide all
show thomas happy
thomas: "У каждого разрешения есть печать! Я даже храню образцы, чтобы не перепутать."
show arthur neutral
arthur: "Тогда проверьте, кто заверил заявку на срочные поставки угля."
menu
choice "Оформить заверенную выписку"
  set public_record = true
  set mayor_trust = mayor_trust + 1
  show thomas happy
  thomas: "По всем правилам! Мэр будет доволен."
  goto sc12
choice "Сравнить даты без официального запроса"
  set coal_schedule = true
  show thomas surprised
  thomas: "Странно... заявку подготовили ещё до пропажи Стержня."
  goto sc12
end

scene path_warehouse_routes
bg warehouse
hide all
show arthur neutral
arthur: "Три маршрута сходятся у старой развязки. Один обслуживает корпорацию, второй — поместье, третий — городской архив."
if penny == true
  show penny happy
  penny: "Я могу прочитать отметки на колёсах тележек. Каждая мастерская использует свой рисунок."
end
menu
choice "Сравнить маркировку тележек"
  set independent_proof = true
  set shipping_mark = true
  goto sc12
choice "Проследить путь по старой схеме"
  set route_token = true
  goto sc12
end

scene path_mansion_mechanism
bg mansion_study
hide all
show arthur neutral
arthur: "У стены стоит механическая модель города. Каждая улица соответствует латунному диску."
if penny == true
  show penny surprised
  penny: "Это не игрушка! Диски связаны с дверцей сейфа."
end
menu
choice "Сопоставить модель с маршрутом перевозки"
  if shipping_mark == true
    set vault_clue = true
    set code_fragment = true
    show arthur happy
    arthur: "Последовательность совпала с отметками на контейнерах."
  else
    show arthur neutral
    arthur: "Не хватает одной отметки. Попробую найти её в кабинете."
  end
  goto sc23
choice "Изучить гравировку на основании"
  set vault_clue = true
  show arthur surprised
  arthur: "Гравировка подсказывает порядок вращения дисков."
  goto sc23
end

scene path_engine_arrival
bg workshop
hide all
show professor neutral
professor: "Вы вернулись раньше, чем я ожидал. У нас ещё есть возможность проверить резервную схему."
show arthur neutral
arthur: "Именно поэтому я пришёл: совету нужны не обещания, а расчёты."
menu
choice "Проверить резервный контур"
  set engine_backup = true
  set professor_trust = professor_trust + 1
  show professor happy
  professor: "Отлично! Даже если Стержень пока не найден, мы сможем выиграть немного времени."
  goto sc26
choice "Сначала обсудить найденные доказательства"
  if documents_found == true
    set public_support = true
    show professor surprised
    professor: "Здесь упомянута схема, которую я никогда не передавал корпорации!"
  end
  goto sc26
end

scene path_council_hearing
bg council_hall
hide all
show mayor neutral
mayor: "Совет готов слушать. Но мы должны отличать доказательства от предположений."
show arthur neutral
arthur: "Тогда начнём с того, как документы связаны между собой."
menu
choice "Показать официальную хронологию"
  if public_record == true
    set public_support = true
    show mayor happy
    mayor: "Эта выписка заверена архивом. Совет примет её к рассмотрению."
  else
    show mayor neutral
    mayor: "Для окончательного вывода понадобится подтверждение."
  end
  goto sc27
choice "Сопоставить свидетельства и технические расчёты"
  if independent_proof == true
    set public_support = true
    show arthur happy
    arthur: "Маршрут груза подтверждён независимо от показаний корпорации."
  elif engine_backup == true
    show professor happy
    professor: "Я могу объяснить, почему время остановки Двигателя изменилось."
  else
    show arthur neutral
    arthur: "Пока у меня больше вопросов, чем ответов."
  end
  goto sc27
end

scene sc_check_ending
if secret_trap == true
  set ending = 4
  goto ending_04
elif time > 0
  if rod_found == true
    if evidence >= 3
      if grime_exposed == true
        set ending = 1
        goto ending_01
      end
    end
  end
  if rod_found == true
    set ending = 2
    goto ending_02
  elif evidence >= 2
    set ending = 2
    goto ending_02
  else
    set ending = 3
    goto ending_03
  end
else
  set ending = 3
  goto ending_03
end

scene ending_01
bg city_sunrise
hide all
show mayor happy
mayor: "Мы справились. Стим-Сити сохранит свою независимость."
show professor happy
professor: "Моя установка снова работает! Никто не сможет использовать её в своих целях."
if penny == true
  show penny happy
  penny: "А я говорила, что мы всё исправим!"
else
  show penny happy
  penny: "Вы вернулись! И Стержень тоже!"
end
show arthur happy
arthur: "Город спасён. Думаю, на сегодня достаточно работы."
"КОНЦОВКА 1. ТРИУМФ ЧИСТОЙ НАУКИ"
"Грайм разоблачён, Стержень возвращён, город спасён."
goto epilogue_good

scene epilogue_good
hide all
"ЭПИЛОГИ"
if harry_trust >= 1
  show harry happy
  "Гарри решает больше не скрывать сведения и получает возможность начать новую жизнь."
end
if mayor_trust >= 1
  show mayor happy
  "Мэр предлагает Артуру официально помогать городу в расследованиях."
end
if ziva_trust >= 1
  show ziva happy
  "Зива приглашает Артура в Клуб изобретателей."
elif ziva_trust < 0
  show ziva neutral
  "Зива прощается с Артуром холодно и неохотно."
end
if professor_trust >= 1
  show professor happy
  "Профессор приглашает Артура и Пенни участвовать в разработке новых систем безопасности."
elif professor_trust < 0
  show professor neutral
  "Профессор признаёт вклад детектива, но сохраняет дистанцию."
end
if don_testimony == true
  show don neutral
  "Дон считает сделку выполненной и больше не вмешивается."
end
goto sc_end

scene ending_02
bg city
hide all
show mayor neutral
mayor: "Мы выиграли время. Но кризис окончательно не закончился."
show professor neutral
professor: "Двигатель можно поддерживать, однако нагрузку придётся постоянно контролировать."
if rod_found == true
  "Стержень возвращён, но Грайм не разоблачён полностью."
else
  "Город временно работает на резервной системе."
end
show arthur neutral
arthur: "Мы предотвратили худшее. Но это ещё не победа."
if penny == true
  show penny neutral
  penny: "Значит, работа ещё не закончена?"
else
  show penny neutral
  "Пенни появляется в эпилоге рядом с профессором."
end
"КОНЦОВКА 2. КОМПРОМИСС ИЗ ПАРА"
goto epilogue_compromise

scene epilogue_compromise
hide all
if harry_statement == true
  show harry neutral
  "Гарри готов выступить против Грайма и больше не скрывать увиденное."
elif harry_trust < 0
  show harry neutral
  "Гарри предпочитает не вмешиваться и сохраняет молчание."
end
if mayor_trust >= 1
  show mayor happy
  "Мэр публично благодарит Артура."
elif mayor_trust < 0
  show mayor neutral
  "Мэр считает, что детектив действовал слишком самостоятельно."
end
if ziva_trust >= 1
  show ziva happy
  "Зива рассказывает, что в клубе больше не замечали подозрительных посетителей."
elif ziva_trust < 0
  show ziva neutral
  "Зива прощается с Артуром холодно."
end
if professor_trust >= 1
  show professor happy
  "Профессор приглашает Артура участвовать в будущих проектах."
elif professor_trust < 0
  show professor neutral
  "Профессор признаёт вклад Артура, но сохраняет дистанцию."
end
if don_testimony == false
  show don angry
  "Дон сохраняет недоверие к Артуру после проваленных переговоров."
end
goto sc_end

scene ending_03
bg city_smoke
hide all
show mayor neutral
mayor: "У нас не осталось выбора. Город должен продолжать работать."
show grime happy
grime: "Уголь — надёжный ресурс, господа."
show arthur neutral
arthur: "Похоже, я опоздал."
if penny == true
  show penny neutral
  penny: "Мы ведь могли всё исправить…"
  show arthur neutral
  arthur: "Одних намерений оказалось недостаточно."
else
  show professor neutral
  professor: "Пенни остаётся со мной и продолжит искать способ вернуть чистую энергию."
end
"КОНЦОВКА 3. УГОЛЬНЫЙ ТУМАН"
goto epilogue_bad

scene epilogue_bad
hide all
if harry_trust >= 1
  show harry neutral
  "Гарри покидает корпорацию, но не решается публично выступить против Грайма."
elif harry_trust < 0
  show harry neutral
  "Гарри остаётся в корпорации и предпочитает молчать."
end
if mayor_trust >= 1
  show mayor neutral
  "Мэр благодарит Артура за попытку, хотя город оказался не готов к переменам."
elif mayor_trust < 0
  show mayor angry
  "Мэр считает, что самостоятельные действия детектива лишили город времени."
end
if ziva_trust >= 1
  show ziva neutral
  "Зива надеется, что однажды Стим-Сити снова увидит чистое небо."
end
if don_testimony == false
  show don angry
  "Дон сохраняет недоверие к Артуру после проваленных переговоров."
end
goto sc_end

scene ending_04
bg tea_cellar
hide all
show arthur neutral
arthur: "Вот и всё. Я слишком поздно понял, насколько опасным оказался этот разговор."
"Слышен звук остановки механизма. Затем наступает тишина."
arthur: "Стим-Сити… простите."
"КОНЦОВКА 4. ВЕРЁВКИ И УПУЩЕННОЕ ВРЕМЯ"
"Иногда одно неверное решение стоит дороже, чем целое расследование."
"Артур остаётся заперт. Таймер истёк, расследование прекращается. Город остаётся без спасения."
goto sc_end

scene sc_end
"Спасибо за прохождение «Сердца Механии»."
`;
