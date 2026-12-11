/* ---------- ДАНІ ---------- */
// англ | переклад | як читається
const W=`apple|яблуко|Епл
water|вода|вОтер
house|будинок|хАус
family|сім'я|фЕмілі
friend|друг|фрЕнд
book|книга|бук
school|школа|скул
street|вулиця|стріт
morning|ранок|мОрнінг
night|ніч|найт
time|час|тайм
money|гроші|мАні
food|їжа|фуд
car|машина|кар
city|місто|сІті
woman|жінка|вУмен
man|чоловік|мен
child|дитина|чАйлд
people|люди|пІпл
doctor|лікар|дОктер
big|великий|біг
small|маленький|смол
happy|щасливий|хЕпі
tired|втомлений|тАйерд
cold|холодний|колд
hot|гарячий|хот
expensive|дорогий|ікспЕнсів
cheap|дешевий|чіп
sell|продавати|сел
open|відкривати|Оупен
close|закривати|клОуз
help|допомагати|хелп
want|хотіти|вонт
need|потребувати|нід
like|подобатися|лайк
live|жити|лів
understand|розуміти|андерстЕнд
ask|питати|аск
answer|відповідь|Енсер
today|сьогодні|тудЕй
tomorrow|завтра|томОроу
always|завжди|Олвейз
never|ніколи|нЕвер
because|тому що|бікОз
weather|погода|вЕзер
kitchen|кухня|кІчін
bread|хліб|бред
work|працювати|вьорк
buy|купувати|бай`.split('\n').map(l=>l.split('|'));
// V1|V2|V3|переклад|читання V1|V2|V3
const V=`be|was / were|been|бути|бі|воз / вер|бін
have|had|had|мати|хев|хед|хед
do|did|done|робити|ду|дід|дан
go|went|gone|йти, їхати|гоу|вент|гон
see|saw|seen|бачити|сі|со|сін
eat|ate|eaten|їсти|іт|ейт|ітн
drink|drank|drunk|пити|дрінк|дренк|дранк
take|took|taken|брати|тейк|тук|тЕйкн
give|gave|given|давати|гів|гейв|гІвн
come|came|come|приходити|кам|кейм|кам
get|got|got|отримувати|гет|гот|гот
make|made|made|робити, створювати|мейк|мейд|мейд
know|knew|known|знати|ноу|нью|ноун
think|thought|thought|думати|тінк|тот|тот
buy|bought|bought|купувати|бай|бот|бот
write|wrote|written|писати|райт|роут|рІтн
speak|spoke|spoken|говорити|спік|споук|спОукн
read|read|read|читати|рід|ред|ред
run|ran|run|бігти|ран|рен|ран
sleep|slept|slept|спати|спліп|слепт|слепт
say|said|said|казати|сей|сед|сед
tell|told|told|розповідати|тел|тоулд|тоулд
find|found|found|знаходити|файнд|фаунд|фаунд
leave|left|left|залишати, іти|лів|лефт|лефт
bring|brought|brought|приносити|брінг|брот|брот
meet|met|met|зустрічати|міт|мет|мет
forget|forgot|forgotten|забувати|форгЕт|форгОт|форгОтн
drive|drove|driven|водити (авто)|драйв|дроув|дрІвн`.split('\n').map(l=>l.split('|'));
// питання, варіанти, індекс правильного, рівень, пояснення
const Q=[
["She ___ a teacher.",["is","are","am"],0,'A1',"he/she/it → is"],
["I ___ coffee every day.",["drink","drinks","drinking"],0,'A1',"З I — без -s"],
["There ___ two books on the table.",["is","are","be"],1,'A1',"Багато → there are"],
["___ you like pizza?",["Do","Does","Are"],0,'A1',"З you питаємо через Do"],
["Як англійською «вода»?",["water","wather","weter"],0,'A1',"water — Вотер"],
["He ___ in Kyiv.",["live","lives","living"],1,'A1',"he/she/it → +s"],
["Yesterday I ___ to the shop.",["go","went","gone"],1,'A2',"go → went (V2)"],
["He ___ TV now.",["watches","is watching","watch"],1,'A2',"Зараз → is + -ing"],
["She is ___ than her sister.",["tall","taller","tallest"],1,'A2',"Порівняння: -er + than"],
["I don't have ___ money.",["some","any","a"],1,'A2',"У запереченні → any"],
["Минулий час від «buy»:",["buyed","bought","boughten"],1,'A2',"buy – bought – bought"],
["I'm going ___ visit my friend tomorrow.",["to","for","at"],0,'A2',"going to + дієслово"],
["I ___ here since 2020.",["live","lived","have lived"],2,'B1',"since → Present Perfect"],
["If it rains, we ___ at home.",["stay","will stay","would stay"],1,'B1',"If + Present → will"],
["The book ___ by millions of people.",["read","is read","reads"],1,'B1',"Пасив: is + V3"],
["You ___ smoke here. It's forbidden.",["must","mustn't","don't have to"],1,'B1',"mustn't = заборонено"],
["I'm used to ___ early.",["get up","getting up","got up"],1,'B1',"used to + -ing"],
["She asked me where ___.",["I lived","did I live","do I live"],0,'B1',"Прямий порядок слів"]
];
const G=[
["to be (бути)","<p><code>I am</code> · <code>he/she/it is</code> · <code>we/you/they are</code></p><p>Заперечення: <code>She isn't</code>. Питання: <code>Is she tired?</code></p>"],
["Present Simple (щодня, завжди)","<p><code>I work</code>, <code>He works</code> (+s для he/she/it).</p><p>Питання: <code>Do you work?</code> / <code>Does he work?</code> Заперечення: <code>I don't work</code>, <code>He doesn't work</code>.</p>"],
["Present Continuous (зараз)","<p><code>am / is / are + дієслово-ing</code></p><p><code>I am reading</code>, <code>She is sleeping</code>. Слова-підказки: now, at the moment.</p>"],
["Past Simple (учора)","<p>Правильні: <code>work → worked</code>. Неправильні: 2-га форма (<code>go → went</code>) — вчіть у розділі «Дієслова».</p><p>Питання: <code>Did you go?</code> Заперечення: <code>I didn't go</code> (після did — перша форма!).</p>"],
["There is / There are, some / any","<p><code>There is a book</code> (один) · <code>There are books</code> (багато).</p><p><code>some</code> — у твердженнях, <code>any</code> — у питаннях і запереченнях.</p>"],
["can / must","<p><code>can</code> — можу: <code>I can swim</code>. <code>must</code> — повинен: <code>You must go</code>. <code>mustn't</code> — не можна.</p>"]
];