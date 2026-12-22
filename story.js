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
aboutText = "Нелинейный стимпанк-детектив: 54 сцены, четыре финала."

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
mayor_office_reverse file=assets/backgrounds/bg_mayor_reverse.png
engine_room_reverse file=assets/backgrounds/bg_engine_reverse.png
workshop_reverse file=assets/backgrounds/bg_workshop_reverse.png
club_reverse file=assets/backgrounds/bg_club_reverse.png
club_room_reverse file=assets/backgrounds/bg_club_room_reverse.png
pawnshop_reverse file=assets/backgrounds/bg_pawn_reverse.png
corporation_reverse file=assets/backgrounds/bg_office_reverse.png
tea_salon_reverse file=assets/backgrounds/bg_tea_reverse.png
tea_cellar_reverse file=assets/backgrounds/bg_tea_cellar_reverse.png
tea_corridor_reverse file=assets/backgrounds/bg_tea_corridor_reverse.png
mansion_gate_reverse file=assets/backgrounds/bg_mansion_gate_reverse.png
mansion_hall_reverse file=assets/backgrounds/bg_mansion_hall_reverse.png
mansion_study_reverse file=assets/backgrounds/bg_mansion_study_reverse.png
vault_room_reverse file=assets/backgrounds/bg_vault_reverse.png
council_hall_reverse file=assets/backgrounds/bg_council_reverse.png
city_archive_reverse file=assets/backgrounds/bg_city_archive_reverse.png
warehouse_reverse file=assets/backgrounds/bg_warehouse_reverse.png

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
invited = false
rod_installed = false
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
karma = 0
v01 = false
v02 = false
v03 = false
v04 = false
v05 = false
v06 = false
v07 = false
v09 = false
v10 = false
v11 = false
v12 = false
v13 = false
v14 = false
v15 = false
v16 = false
v17 = false
v18 = false
v19 = false
v20 = false
v21 = false
v22 = false
v23 = false
v24 = false
v25 = false
v26 = false
v27 = false
v28 = false
v29 = false
v30 = false
v31 = false
v32 = false
v33 = false
v34 = false
v35 = false
v36 = false
v37 = false
v38 = false
v39 = false
v40 = false
v41 = false
v42 = false
v43 = false
v44 = false
v45 = false
v46 = false
v47 = false
v48 = false
v49 = false
v50 = false

[scene]
scene sc01
bg city
hide all
if v01 == true
goto sc08
end
set v01 = true
show arthur neutral
bg city
arthur: "Стим-Сити. Город, который никогда не спит. По крайней мере, так было до сегодняшнего утра."
show arthur neutral
arthur: "Меня зовут Артур Коппер. Сегодня на улице впервые погасли фонари среди бела дня. Через минуту пришла записка от мэра."
menu
choice "Ответить на вызов мэра"
goto sc02
end

scene sc02
bg mayor_office
hide all
if v02 == true
goto sc08
end
set v02 = true
show mayor neutral
mayor: "Этой ночью исчез Эфирный Стержень! Через сорок восемь часов Двигатель остановится."
show arthur neutral
bg mayor_office
bg mayor_office_reverse
arthur: "А кому выгодна остановка?"
show mayor neutral
bg mayor_office
mayor: "Угольная корпорация уже приготовила контракт. Но обвинять без доказательств я не могу. Пока прошу вас не разглашать пропажу. Вот поручение: с ним вам откроют общие реестры и грузовые журналы."
menu
choice "Обещать конфиденциальность"
set mayor_trust = mayor_trust + 1
show arthur neutral
bg mayor_office_reverse
arthur: "Не стану поднимать панику."
goto sc03
choice "Потребовать предупредить жителей"
set karma = karma + 1
set mayor_trust = mayor_trust - 1
show arthur neutral
arthur: "Люди должны знать, что им грозит. Даже если совету это не понравится."
goto sc03
end

scene sc03
bg engine_room
hide all
if v03 == true
goto sc08
end
set v03 = true
show professor neutral
professor: "Корпус цел. Для штатного извлечения нужна моя перфокарта или её копия. Оригинал лежал в сумке, которую я забыл после лекции в Клубе изобретателей."
show penny neutral
bg engine_room_reverse
penny: "Возьмите меня! Я разбираюсь в механизмах."
show professor neutral
bg engine_room
professor: "А если она останется, мы выиграем двенадцать часов."
menu
choice "Взять Пенни"
set penny = true
set professor_trust = professor_trust + 1
goto sc04
choice "Оставить у Двигателя"
set time = 60
set professor_trust = professor_trust + 1
goto sc05
end

scene sc04
bg engine_room
hide all
if v04 == true
goto sc08
end
set v04 = true
show penny neutral
bg engine_room_reverse
penny: "Смотрите! На креплении след от карты. Кто-то торопился."
show arthur neutral
bg engine_room
arthur: "Значит, искать надо не лом, а ключ."
menu
choice "Расспросить профессора"
goto sc06
choice "Проверить технический журнал"
goto sc07
end

scene sc05
bg workshop
hide all
if v05 == true
goto sc08
end
set v05 = true
show professor neutral
professor: "Пенни уже занялась резервом. Сумку с картой я оставил в Клубе изобретателей."
show arthur neutral
bg workshop
bg workshop_reverse
arthur: "Надеюсь, ваша память работает лучше предохранителей."
menu
choice "Уточнить обстоятельства"
goto sc06
choice "Взять журнал допуска"
goto sc07
end

scene sc06
bg workshop
hide all
if v06 == true
goto sc08
end
set v06 = true
show professor neutral
professor: "Вчера показывал чертежи в клубе. Сумка исчезла после лекции."
if penny == true
show penny neutral
bg workshop_reverse
penny: "Я видела, как профессор носит эту сумку. Застёжка у неё необычная."
end
menu
choice "Поддержать профессора"
set professor_trust = professor_trust + 1
show arthur neutral
bg workshop
arthur: "Сейчас важнее вспомнить, кто стоял рядом с вами. Винить себя будете потом."
goto sc08
choice "Потребовать объяснений"
set professor_trust = professor_trust - 1
show arthur neutral
arthur: "Мне нужен точный список тех, кто видел карту. Даже если это поставит вас в неловкое положение."
goto sc08
choice "Попросить техническую выписку"
goto sc07
end

scene sc07
bg workshop
hide all
if v07 == true
goto sc08
end
set v07 = true
show arthur neutral
bg workshop
bg workshop_reverse
arthur: "Запись об извлечении есть, а подписи нет."
show professor neutral
bg workshop
professor: "Я могу заверить, что корпус не взломан и механизм открылся штатно. Это не назовёт вора, но исключит случайную поломку. Мне нужны три часа."
if penny == true
show penny neutral
bg workshop_reverse
penny: "Запись о допуске есть, а отметки о ремонте нет. Странно."
end
menu
choice "Получить заключение"
set professor_report = true
set evidence = evidence + 1
set time = time - 3
goto sc08
choice "Сэкономить время"
goto sc08
end

scene sc08
bg city
hide all
show arthur neutral
if v09 == true || v14 == true || v16 == true || v25 == true
bg city
arthur: "Этот след уже проверен. Не стану тратить часы на те же двери. Что осталось?"
end
arthur: "Разложу записи. Сумка ведёт в клуб; контракт — к Грайму и в архив. Стержень тяжёлый: стоит проверить городской грузовой склад."
menu
choice "Клуб изобретателей" if v09 == false
goto sc09
choice "Городской архив" if v14 == false
goto sc14
choice "Угольная корпорация" if v16 == false
goto sc16
choice "Грузовой склад" if v25 == false
goto sc25
choice "Вернуться к профессору с тем, что есть"
goto sc47
choice "Ехать по известному адресу поместья" if address_known == true && v39 == false
goto sc39
end

scene sc09
bg club
hide all
if v09 == true
show arthur neutral
bg club
bg club_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v09 = true
set time = time - 1
show ziva neutral
bg club
ziva: "Стерлинг оставил здесь сумку? Любопытно. Я не выдаю имена гостей первому встречному. Докажите, что умеете наблюдать."
ziva: "Что движется без ног и заставляет двигаться других?"
show arthur neutral
bg club_reverse
arthur: "Вы даже кризис превращаете в представление."
if penny == true
show penny neutral
penny: "Она проверяет нас, а не наши знания."
end
menu
choice "Шестерня"
set ziva_trust = ziva_trust + 1
goto sc10
choice "Попросить не тратить время на загадки"
set ziva_trust = ziva_trust - 1
goto sc11
end

scene sc10
bg club_room
hide all
if v10 == true
show arthur neutral
bg club_room
bg club_room_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v10 = true
set time = time - 1
show ziva neutral
bg club_room
ziva: "После лекции здесь осталась квитанция."
show arthur neutral
bg club_room_reverse
arthur: "Кожаная сумка с металлической застёжкой, дата совпадает. Это ещё не доказательство кражи, но номер сделки можно проверить."
if penny == true
show penny neutral
penny: "Номер сделки выбит дважды. Его легко сверить."
end
menu
choice "Забрать квитанцию"
set receipt_found = true
set evidence = evidence + 1
goto sc12
choice "Проверить список гостей"
goto sc13
end

scene sc11
bg club
hide all
if v11 == true
show arthur neutral
bg club
bg club_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v11 = true
set time = time - 1
show ziva neutral
bg club
ziva: "Список гостей я вам не дам. А вот служитель видел человека с похожей сумкой у ломбарда за углом. Дальше разбирайтесь сами."
menu
choice "Идти в ломбард"
goto sc12
choice "Вернуться к выбору следа"
goto sc08
end

scene sc12
bg pawnshop
hide all
if v12 == true
show arthur neutral
bg pawnshop
bg pawnshop_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v12 = true
set time = time - 1
show arthur neutral
"Артур предъявляет поручение мэра. Ломбардщик сверяет описание сумки с журналом и показывает запись о выкупе."
arthur: "Сумку выкупили люди Паровых Триад. В журнале стоит их знак."
show arthur neutral
arthur: "Можно искать покупателя или выяснить, кто принёс сумку."
if penny == true
show penny neutral
penny: "Запишите номер страницы. Вдруг журнал потом исчезнет."
end
if v31 == false
menu
choice "Искать покупателя"
goto sc31
choice "Проверить имя продавца"
goto sc13
choice "Вернуться к выбору следа"
goto sc08
end
else
menu
choice "Проверить имя продавца"
goto sc13
choice "Вернуться к выбору следа"
goto sc08
end
end

scene sc13
bg club_room
hide all
if v13 == true
show arthur neutral
bg club_room
bg club_room_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v13 = true
set time = time - 1
show arthur neutral
if v12 == true
"По номеру сделки Артур сверяет запись ломбарда со списком посетителей клуба."
else
"Зива разрешает сверить список гостей с журналом служебных пропусков."
end
arthur: "В записи фигурирует служащий корпорации. Имя зачёркнуто, но печать осталась."
if v16 == false
if v21 == false
menu
choice "Идти в корпорацию"
goto sc16
choice "Проверить городские контракты"
goto sc21
end
else
menu
choice "Идти в корпорацию"
goto sc16
end
end
else
if v21 == false
menu
choice "Проверить городские контракты"
goto sc21
end
else
goto sc08
end
end

scene sc14
bg city_archive
hide all
if v14 == true
show arthur neutral
bg city_archive
bg city_archive_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v14 = true
set time = time - 1
show arthur neutral
"Архивариус проверяет поручение мэра и выдаёт открытый реестр заявок на поставки."
arthur: "Запрос на уголь поступил до исчезновения Стержня. Совпадение слишком удобное."
if penny == true
show penny neutral
penny: "Заявка на уголь раньше аварии? Удобно устроились."
end
if v26 == false
menu
choice "Запросить заверенную копию"
if corporate_docs == false
set corporate_docs = true
set evidence = evidence + 1
end
set documents_found = true
goto sc15
choice "Проследить перевозку"
goto sc26
end
else
menu
choice "Запросить заверенную копию"
if corporate_docs == false
set corporate_docs = true
set evidence = evidence + 1
end
set documents_found = true
goto sc15
end
end

scene sc15
bg city_archive
hide all
if v15 == true
show arthur neutral
bg city_archive
bg city_archive_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v15 = true
set time = time - 1
show arthur neutral
arthur: "Печать подлинная. Но контракт доказывает выгоду, а не кражу."
if v21 == false
menu
choice "Искать официальную поддержку"
goto sc21
choice "Вернуться к выбору следа"
goto sc08
end
else
menu
choice "Вернуться к выбору следа"
goto sc08
end
end

scene sc16
bg corporation
hide all
if v16 == true
show arthur neutral
bg corporation
bg corporation_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v16 = true
set time = time - 1
show harry neutral
bg corporation
harry: "Вы к барону? У него очень плотное расписание."
show arthur neutral
bg corporation_reverse
arthur: "Мне нужен человек, который ведёт поставки."
if penny == true
show penny neutral
penny: "У него на столе настоящий старый регулятор!"
end
menu
choice "Расспросить о механизме на столе"
set harry_trust = harry_trust + 1
goto sc17
choice "Запросить официальную встречу с бароном"
set harry_trust = harry_trust - 1
goto sc18
end

scene sc17
bg corporation
hide all
if v17 == true
show arthur neutral
bg corporation
bg corporation_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v17 = true
set time = time - 1
show harry neutral
bg corporation
harry: "Эта шестерня из старого регулятора. Редкость!"
show arthur neutral
bg corporation_reverse
arthur: "Вы замечаете такие мелочи. Скажите, в поставках за последние дни было что-нибудь необычное?"
show harry neutral
bg corporation
harry: "Барон велел провести платёж задним числом. Я сохранил номер и копию строки реестра. Не хочу отвечать за чужую подпись."
menu
choice "Обещать защиту свидетеля"
set harry_trust = harry_trust + 1
goto sc19
choice "Попросить только номер платежа"
goto sc20
end

scene sc18
bg corporation
hide all
if v18 == true
show arthur neutral
bg corporation
bg corporation_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v18 = true
set time = time - 1
show grime neutral
bg corporation
grime: "Любая корпорация стремится к развитию. Это не преступление."
show arthur neutral
bg corporation_reverse
arthur: "Особенно когда конкуренты внезапно теряют ключевые детали."
show grime neutral
bg corporation
grime: "В поместье хранится моя коллекция регуляторов. Приезжайте, если хотите убедиться, что я занимаюсь законным делом. Вот адрес."
set address_known = true
set invited = true
if v39 == false
menu
choice "Принять приглашение в поместье"
set address_known = true
set invited = true
goto sc39
choice "Уйти и проверить другой маршрут"
goto sc08
end
else
menu
choice "Уйти и проверить другой маршрут"
goto sc08
end
end

scene sc19
bg corporation
hide all
if v19 == true
show arthur neutral
bg corporation
bg corporation_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v19 = true
set time = time - 1
show harry neutral
bg corporation
harry: "Я видел распоряжение о перевозке. Если барон узнает, меня уволят."
show arthur neutral
bg corporation_reverse
arthur: "Я могу не называть вас в разговоре с бароном. Но официальную защиту вправе дать только мэр."
menu
choice "Записать показания"
set harry_statement = true
set evidence = evidence + 1
goto sc20
choice "Попросить мэра обеспечить защиту Гарри"
set harry_statement = true
set evidence = evidence + 1
set mayor_trust = mayor_trust + 1
set harry_protected = true
set karma = karma + 2
"Мэр принимает Гарри под охрану до заседания совета."
goto sc22
end

scene sc20
bg corporation
hide all
if v20 == true
show arthur neutral
bg corporation
bg corporation_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v20 = true
set time = time - 1
show arthur neutral
"По номеру Гарри Артур находит строку реестра."
arthur: "Платёж посреднику проведён накануне кражи; в графе доставки указан загородный адрес."
set address_known = true
if penny == true
show penny neutral
penny: "Адрес есть. Но один платёж ещё не доказывает кражу."
end
if v39 == false
if v31 == false
menu
choice "Забрать копию и ехать"
if corporate_docs == false
set corporate_docs = true
set evidence = evidence + 1
end
set documents_found = true
set address_known = true
goto sc39
choice "Сверить платёж с Доном"
if corporate_docs == false
set corporate_docs = true
set evidence = evidence + 1
end
set documents_found = true
goto sc31
choice "Вернуться к развилке"
goto sc08
end
else
menu
choice "Забрать копию и ехать"
if corporate_docs == false
set corporate_docs = true
set evidence = evidence + 1
end
set documents_found = true
set address_known = true
goto sc39
choice "Вернуться к развилке"
goto sc08
end
end
else
if v31 == false
menu
choice "Сверить платёж с Доном"
if corporate_docs == false
set corporate_docs = true
set evidence = evidence + 1
end
set documents_found = true
goto sc31
choice "Вернуться к развилке"
goto sc08
end
else
menu
choice "Вернуться к развилке"
goto sc08
end
end
end

scene sc21
bg mayor_office
hide all
if v21 == true
show arthur neutral
bg mayor_office
bg mayor_office_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v21 = true
set time = time - 1
show mayor neutral
bg mayor_office
mayor: "Общие реестры открыты по моему поручению. Но доступ к закрытым разрешениям и сопровождение Гвардии придётся оформить отдельно."
show arthur neutral
bg mayor_office_reverse
arthur: "Если не откроете, объясняться придётся перед всем городом."
menu
choice "Просить сопровождение Гвардии"
set mayor_trust = mayor_trust + 1
goto sc22
choice "Работать без огласки"
goto sc23
end

scene sc22
bg mayor_office
hide all
if v22 == true
show arthur neutral
bg mayor_office
bg mayor_office_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v22 = true
set time = time - 1
"Мэр вызывает инспектора Томаса и поручает ему помочь с проверкой перевозок."
show thomas neutral
bg mayor_office
thomas: "Инспектор Томас к вашим услугам! У меня даже жетон начищен."
show arthur neutral
bg mayor_office_reverse
arthur: "Надеюсь, полномочия тоже."
menu
choice "Оформить сопровождение"
set thomas_help = true
goto sc24
choice "Попросить только выписку"
goto sc23
end

scene sc23
bg city_archive
hide all
if v23 == true
show arthur neutral
bg city_archive
bg city_archive_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v23 = true
set time = time - 1
show arthur neutral
arthur: "В реестре есть разрешение на ночной вывоз энергетического оборудования."
if penny == true
show penny neutral
penny: "Разрешение на вывоз — не разрешение на разборку Двигателя."
end
if v26 == false
menu
choice "Заверить выписку"
if corporate_docs == false
set corporate_docs = true
set evidence = evidence + 1
end
set documents_found = true
goto sc24
choice "Проверить склад"
goto sc26
end
else
menu
choice "Заверить выписку"
if corporate_docs == false
set corporate_docs = true
set evidence = evidence + 1
end
set documents_found = true
goto sc24
end
end

scene sc24
bg city_archive
hide all
if v24 == true
show arthur neutral
bg city_archive
bg city_archive_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v24 = true
set time = time - 1
show arthur neutral
arthur: "Получатель груза — поместье Грайма. Теперь есть куда ехать."
set address_known = true
if v39 == false
if v31 == false
menu
choice "Ехать по найденному адресу"
set address_known = true
goto sc39
choice "Сначала проверить посредника"
set address_known = true
goto sc31
choice "Вернуться к выбору следа"
goto sc08
end
else
menu
choice "Ехать по найденному адресу"
set address_known = true
goto sc39
choice "Вернуться к выбору следа"
goto sc08
end
end
else
if v31 == false
menu
choice "Сначала проверить посредника"
set address_known = true
goto sc31
choice "Вернуться к выбору следа"
goto sc08
end
else
menu
choice "Вернуться к выбору следа"
goto sc08
end
end
end

scene sc25
bg warehouse
hide all
if v25 == true
show arthur neutral
bg warehouse
bg warehouse_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v25 = true
set time = time - 1
show arthur neutral
"По городскому грузовому журналу Артур находит склад, обслуживающий тяжёлые энергетические грузы."
arthur: "На полу свежие следы тяжёлой тележки. Кто-то вывез груз ночью."
if penny == true
show penny neutral
penny: "Следы глубокие. Тележка была явно нагружена."
end
if v26 == false
menu
choice "Изучить накладные"
goto sc26
choice "Осмотреть контейнер"
goto sc27
end
else
menu
choice "Осмотреть контейнер"
goto sc27
end
end

scene sc26
bg warehouse
hide all
if v26 == true
show arthur neutral
bg warehouse
bg warehouse_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v26 = true
set time = time - 1
show arthur neutral
arthur: "Груз обозначен как запасной регулятор. Вес не соответствует описанию."
menu
choice "Снять копию"
if corporate_docs == false
set corporate_docs = true
set evidence = evidence + 1
end
set documents_found = true
goto sc28
choice "Проследить маршрут"
goto sc29
end

scene sc27
bg warehouse
hide all
if v27 == true
show arthur neutral
bg warehouse
bg warehouse_reverse
arthur: "Здесь я уже всё проверил. Нужно искать другой след."
goto sc08
end
set v27 = true
set time = time - 1
show arthur neutral
arthur: "Амортизаторы рассчитаны на хрупкую энергетическую деталь. На крышке знак Триад."
if penny == true
show penny neutral
penny: "Такие амортизаторы ставят на ящики с чувствительными деталями."
end
if v31 == false
menu
choice "Искать перевозчика"
goto sc31
choice "Сверить маршрут"
goto sc29
end
else
menu
choice "Сверить маршрут"
goto sc29
end
end

scene sc28
bg warehouse
hide all
if v28 == true
goto sc08
end
set v28 = true
set time = time - 1
show arthur neutral
bg warehouse
bg warehouse_reverse
arthur: "На копии накладной — печать корпорации и знак Триад. Дон не сможет сказать, что впервые слышит о грузе."
if v31 == false
menu
choice "Предъявить Дону"
goto sc31
choice "Найти адрес по накладной"
goto sc29
end
else
menu
choice "Найти адрес по накладной"
goto sc29
end
end

scene sc29
bg city
hide all
if v29 == true
goto sc08
end
set v29 = true
set time = time - 1
show arthur neutral
bg city
arthur: "Маршрут заканчивается у частного поместья. Осталось проверить владельца."
menu
choice "Проверить адрес"
goto sc30
choice "Проверить другие улики, прежде чем ехать"
goto sc08
end

scene sc30
bg city_archive
hide all
if v30 == true
goto sc08
end
set v30 = true
set time = time - 1
show arthur neutral
bg city_archive
bg city_archive_reverse
arthur: "В земельном реестре указан Грайм. Теперь у меня есть адрес, даже если Дон откажется говорить."
set address_known = true
if v39 == false
if v21 == false
menu
choice "Ехать в поместье"
set address_known = true
goto sc39
choice "Предупредить мэра"
set address_known = true
goto sc21
end
else
menu
choice "Ехать в поместье"
set address_known = true
goto sc39
end
end
else
if v21 == false
menu
choice "Предупредить мэра"
set address_known = true
goto sc21
end
else
goto sc08
end
end

scene sc31
bg tea_salon
hide all
if v31 == true
goto sc08
end
set v31 = true
set time = time - 1
if penny == true
show penny neutral
bg tea_salon_reverse
penny: "Я подожду у служебного входа. Если что, стукните трижды по трубе."
hide all
end
show don neutral
bg tea_salon
don: "Детектив Коппер. Чай или неприятности?"
show arthur neutral
bg tea_salon
bg tea_salon_reverse
arthur: "Мне нужен Эфирный Стержень."
show don neutral
bg tea_salon
don: "Мои люди возят грузы. Если вы ищете один из них, я хочу знать, зачем вам понадобились мои люди."
menu
choice "Предложить обмен: сведения за честное изложение роли Триад"
set don_respect = don_respect + 1
goto sc32
choice "Потребовать назвать заказчика без сделки"
set don_respect = don_respect - 2
set karma = karma - 1
goto sc33
end

scene sc32
bg tea_salon
hide all
if v32 == true
goto sc08
end
set v32 = true
set time = time - 1
show don neutral
don: "Заказчик назвал груз регулятором. Если это краденый Стержень, он подставил моих людей. Я дам адрес, если вы не припишете нам того, чего мы не делали."
menu
choice "Согласиться: не скрывать факты, но не обвинять без доказательств"
set don_respect = don_respect + 1
set karma = karma + 1
goto sc34
choice "Не брать обязательств перед синдикатом"
goto sc38
end

scene sc33
bg tea_salon
hide all
if v33 == true
goto sc08
end
set v33 = true
set time = time - 1
show don neutral
don: "Вы путаете мой салон с участком Гвардии."
show arthur neutral
bg tea_salon
bg tea_salon_reverse
arthur: "А вы путаете вежливость с безнаказанностью."
menu
choice "Извиниться и уйти"
set karma = karma + 1
goto sc38
choice "Настаивать на немедленном ответе, рискуя задержанием"
set karma = karma - 2
goto sc35
end

scene sc34
bg tea_salon
hide all
if v34 == true
goto sc08
end
set v34 = true
set time = time - 1
show don neutral
don: "Груз доставили в поместье Грайма. Там бронированный сейф. Вот адрес. Если понадобятся мои слова в суде, возьмите подписанную копию."
set address_known = true
if v39 == false
menu
choice "Взять письменное свидетельство"
set don_testimony = true
set evidence = evidence + 1
set address_known = true
goto sc39
choice "Взять только адрес, не подвергая источник огласке"
set address_known = true
goto sc39
choice "Вернуться к другим зацепкам"
set address_known = true
goto sc08
end
else
menu
choice "Вернуться к другим зацепкам"
set address_known = true
goto sc08
end
end

scene sc35
bg tea_cellar
hide all
if v35 == true
goto sc08
end
set v35 = true
set time = time - 1
show arthur neutral
bg tea_cellar
bg tea_cellar_reverse
arthur: "Дон приказал вывести меня через служебную дверь. Вместо улицы — подсобка. Замок щёлкнул."
if penny == true
menu
choice "Подать условный сигнал Пенни"
goto sc36
choice "Попытаться договориться"
goto sc37
end
else
goto sc37
end

scene sc36
bg tea_corridor
hide all
if v36 == true
goto sc08
end
set v36 = true
set time = time - 1
show penny neutral
bg tea_corridor_reverse
penny: "Я заметила, что вы задержались. Замок старый, а я не зря ношу инструменты."
show arthur neutral
bg tea_corridor
arthur: "Отличная работа. Теперь уходим."
menu
choice "Искать другой след"
goto sc38
choice "Вернуться к Двигателю"
goto sc47
end

scene sc37
bg tea_cellar
hide all
if v37 == true
goto sc08
end
set v37 = true
set time = time - 1
show arthur neutral
bg tea_cellar
bg tea_cellar_reverse
arthur: "Дон, вы ведь не хотите отвечать за гибель города?"
show don neutral
bg tea_cellar
don: "За ваши слова отвечаете вы сами, детектив."
if don_respect >= 0 || documents_found == true
menu
choice "Предложить прекратить конфликт и уйти без показаний"
set time = time - 4
don: "Уходите. Ваши бумаги мне ни к чему, а скандал — тем более."
goto sc38
choice "Отказаться от условий и ждать освобождения"
set secret_trap = true
set time = 0
goto sc54
end
elif penny == true
goto sc36
else
set secret_trap = true
set time = 0
goto sc54
end

scene sc38
bg city
hide all
if v38 == true
goto sc08
end
set v38 = true
set time = time - 1
show arthur neutral
bg city
arthur: "На помощь Дона больше рассчитывать нельзя. В записной книжке остались другие следы. Если они исчерпаны, пора предупредить профессора."
menu
choice "Вернуться к ранним зацепкам"
goto sc08
choice "Вернуться к Двигателю"
goto sc47
end

scene sc39
bg mansion_gate
hide all
if v39 == true
goto sc50
end
set v39 = true
set time = time - 1
show arthur neutral
bg mansion_gate
bg mansion_gate_reverse
arthur: "Вот и поместье. Главный вход позволит поговорить с хозяином; служебный — проверить груз, но без разрешения это риск."
menu
choice "Главный вход"
goto sc40
choice "Служебный вход"
goto sc41
end

scene sc40
bg mansion_hall
hide all
if v40 == true
goto sc50
end
set v40 = true
set time = time - 1
show grime neutral
grime: "Детектив? Я разрешаю вам осмотреть коллекцию, но не личные бумаги."
show arthur neutral
bg mansion_hall
bg mansion_hall_reverse
arthur: "Начнём с коллекции и накладных. Если возникнут вопросы, я обращусь к совету."
menu
choice "Попросить показать документы на доставленный регулятор"
goto sc42
choice "Попросить показать коллекцию"
goto sc43
end

scene sc41
bg mansion_gate
hide all
if v41 == true
goto sc50
end
set v41 = true
set time = time - 1
show arthur neutral
bg mansion_gate
bg mansion_gate_reverse
arthur: "Служебный вход охраняется. Нужно решить, стоит ли рисковать."
if penny == true
show penny neutral
penny: "Замок старый. Могу открыть, но разрешения у нас нет. Решать вам."
menu
choice "Рискнуть и войти"
goto sc43
choice "Отказаться от проникновения"
goto sc47
end
elif thomas_help == true
show thomas neutral
bg mansion_gate
thomas: "Предъявлю жетон и попрошу сверить грузовой журнал. Обыск без разрешения нам не позволят."
goto sc42
else
if v40 == false
menu
choice "Войти официально"
goto sc40
choice "Отказаться от риска"
goto sc47
end
else
menu
choice "Отказаться от риска"
goto sc47
end
end
end

scene sc42
bg mansion_study
hide all
if v42 == true
goto sc50
end
set v42 = true
set time = time - 1
show arthur neutral
"Пока слуга ищет накладную, Артур замечает на столе распоряжение о перевозке Стержня с подписью Грайма."
menu
choice "Забрать документы"
if mansion_docs == false
set mansion_docs = true
set evidence = evidence + 1
end
set documents_found = true
goto sc44
choice "Искать подсказку к сейфу"
goto sc43
end

scene sc43
bg mansion_hall
hide all
if v43 == true
goto sc50
end
set v43 = true
set time = time - 1
show arthur neutral
bg mansion_hall
bg mansion_hall_reverse
arthur: "На раме портрета три символа, повторяющиеся на замке. Грайм любит прятать вещи на виду."
if v44 == true
menu
choice "Применить найденный код"
set vault_clue = true
goto sc45
choice "Уйти"
goto sc47
end
else
menu
choice "Запомнить последовательность"
set vault_clue = true
goto sc44
choice "Не тратить время и уйти"
goto sc47
end
end

scene sc44
bg vault_room
hide all
if v44 == true
goto sc50
end
set v44 = true
set time = time - 1
show arthur neutral
bg vault_room
bg vault_room_reverse
arthur: "За смотровым стеклом — цилиндр с клеймом Стерлинга. Стержень здесь. Осталось открыть сейф, пока нас не обнаружили."
if penny == true
show penny neutral
penny: "Дайте мне минуту."
menu
choice "Доверить замок Пенни"
goto sc45
choice "Уйти без Стержня"
goto sc47
end
elif vault_clue == true
menu
choice "Ввести символы"
goto sc45
choice "Уйти без Стержня"
goto sc47
end
else
if v43 == false
menu
choice "Искать подсказку"
goto sc43
choice "Уйти без Стержня"
goto sc47
end
else
menu
choice "Уйти без Стержня"
goto sc47
end
end
end

scene sc45
bg vault_room
hide all
if v45 == true
goto sc50
end
set v45 = true
set time = time - 1
show arthur neutral
bg vault_room
bg vault_room_reverse
arthur: "Замок уступил. Стержень цел. Из холла доносятся шаги: если задержусь, рискую потерять и груз, и доказательства."
menu
choice "Немедленно к Двигателю"
set rod_found = true
goto sc47
choice "Задержаться ради документов"
set rod_found = true
set time = time - 3
goto sc46
end

scene sc46
bg mansion_study
hide all
if v46 == true
goto sc50
end
set v46 = true
set time = time - 1
show arthur neutral
bg mansion_study
bg mansion_study_reverse
arthur: "Здесь оригинал распоряжения и расчёт прибыли после остановки Двигателя. Теперь мотив и действие связаны."
menu
choice "Забрать папку"
if mansion_docs == false
set mansion_docs = true
set evidence = evidence + 1
end
set documents_found = true
goto sc47
choice "Уйти немедленно: шаги уже у двери"
goto sc47
end

scene sc47
bg engine_room
hide all
if v47 == true
goto sc50
end
set v47 = true
set time = time - 1
show professor neutral
professor: "Детектив! Что удалось выяснить?"
if rod_found == true && time > 0
set rod_installed = true
show professor neutral
professor: "Дайте его сюда! Контуры выравниваются. Мы успели."
else
show professor neutral
if rod_found == true
professor: "Стержень цел, но контуры уже остыли. Перезапуск займёт время; городу нужна временная энергия."
else
professor: "Без Стержня мы зависим от резерва. Совет должен решить, чем его заменить."
end
end
if v48 == false
menu
choice "Подготовить заключение"
goto sc48
choice "Сразу в совет"
goto sc50
end
else
menu
choice "Сразу в совет"
goto sc50
end
end

scene sc48
bg workshop
hide all
if v48 == true
goto sc50
end
set v48 = true
set time = time - 1
show professor neutral
professor: "Я готов подтвердить, что Стержень извлекли штатным способом. Но заключение надо заверить."
menu
choice "Заверить заключение"
if professor_report == false
set professor_report = true
set evidence = evidence + 1
end
set time = time - 2
goto sc49
choice "Не задерживаться"
goto sc50
end

scene sc49
bg council_hall
hide all
if v49 == true
goto sc50
end
set v49 = true
set time = time - 1
show mayor neutral
mayor: "Совет требует доказательств. Одного подозрения недостаточно."
show arthur neutral
bg council_hall
bg council_hall_reverse
arthur: "Тогда будем говорить только о том, что можем подтвердить."
menu
choice "Просить закрытое слушание для защиты свидетелей"
set karma = karma + 1
if harry_statement == true
set harry_protected = true
end
set mayor_trust = mayor_trust + 1
goto sc50
choice "Настаивать на открытом слушании, рискуя раскрыть источники"
set karma = karma - 2
set harry_protected = false
goto sc50
end

scene sc50
bg council_hall
hide all
set v50 = true
show grime neutral
grime: "Город нуждается в энергии, а не в детективных романах."
show arthur neutral
bg council_hall
bg council_hall_reverse
arthur: "Совет должен отделить подозрения от доказательств."
if rod_installed == true
if evidence >= 3 && mansion_docs == true && karma >= 2
set grime_exposed = true
goto sc51
else
goto sc52
end
elif time > 0 && evidence >= 2 && karma >= 0
goto sc52
else
goto sc53
end

scene sc51
bg city_sunrise
hide all
show mayor neutral
mayor: "Контракт отклонён. Материалы переданы следствию."
show professor neutral
professor: "Двигатель снова работает!"
show penny neutral
penny: "А теперь можно заняться защитой от таких умников."
show arthur neutral
bg city_sunrise
arthur: "Будущее, оказывается, тоже нуждается в ремонте."
set ending = 1
"КОНЦОВКА 1. ТРИУМФ ЧИСТОЙ НАУКИ"
if harry_statement == true && harry_protected == true
show harry neutral
harry: "Теперь я могу дать показания открыто."
end
if mayor_trust >= 1
show mayor neutral
mayor: "Городу пригодится ваша помощь и впредь."
end
"Спасибо за прохождение «Сердца Механии»."

scene sc52
bg engine_room
hide all
show mayor neutral
mayor: "Мы отложили окончательное решение. Но влияние барона ещё слишком велико."
show arthur neutral
bg engine_room
bg engine_room_reverse
arthur: "Значит, дело пока не закрыто."
set ending = 2
"КОНЦОВКА 2. КОМПРОМИСС ИЗ ПАРА"
if rod_installed == true
show professor neutral
bg engine_room
professor: "Двигатель работает, но барон ещё на свободе."
else
show professor neutral
professor: "Совет согласился на временные поставки без монополии. Резерв продержится до их начала. Восстановление Двигателя остаётся нашей задачей."
end
"Спасибо за прохождение «Сердца Механии»."

scene sc53
bg city_smoke
hide all
show grime neutral
grime: "Корпорация обеспечит город энергией. Разумеется, на условиях контракта."
show arthur neutral
bg city_smoke
arthur: "Совет подписал контракт, чтобы не оставить город без света. Теперь за каждый час работы мы платим барону."
set ending = 3
"КОНЦОВКА 3. УГОЛЬНЫЙ ТУМАН"
"Спасибо за прохождение «Сердца Механии»."

scene sc54
bg tea_cellar
hide all
show arthur neutral
bg tea_cellar
bg tea_cellar_reverse
arthur: "Я стучал до тех пор, пока не заболели руки. За дверью — тишина."
show arthur neutral
"За стеной затихает гул городских механизмов. Последние часы резерва истекли. Центральный Двигатель остановился."
arthur: "Всё. Я так и не выбрался. Стержень не вернулся, а город остался без энергии."
"Артур остаётся запертым в подсобке. Никто не погиб, но расследование завершилось провалом."
set ending = 4
"КОНЦОВКА 4. ВЕРЁВКИ И УПУЩЕННОЕ ВРЕМЯ"
"Спасибо за прохождение «Сердца Механии»."

`;
