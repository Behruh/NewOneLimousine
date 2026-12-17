export const languages=[
 {code:'it',name:'Italiano',file:'index.html'},
 {code:'en',name:'English',file:'en.html'},
 {code:'es',name:'Español',file:'es.html'},
 {code:'ru',name:'Русский',file:'ru.html'},
 {code:'zh-Hans',name:'简体中文',file:'zh.html'}
]
// Each row follows the order of the language menu.
const strings={
 quote:["Richiedi preventivo", "Request a quote", "Pedir presupuesto", "Узнать стоимость", "获取报价"],
 driver:["Con conducente", "With driver", "Con conductor", "С водителем", "配司机"],
 self:["Senza conducente", "Self-drive", "Sin conductor", "Без водителя", "自驾租车"],
 next:["Successiva", "Next", "Siguiente", "Далее", "下一张"],
 prev:["Precedente", "Previous", "Anterior", "Назад", "上一张"],
 close:["Chiudi", "Close", "Cerrar", "Закрыть", "关闭"],
 services:["Servizi", "Services", "Servicios", "Услуги", "服务"],
 fleet:["Flotta", "Fleet", "Flota", "Автопарк", "车队"],
 destinations:["Destinazioni", "Destinations", "Destinos", "Направления", "目的地"],
 about:["Chi siamo", "About us", "Quiénes somos", "О нас", "关于我们"],
 contact:["Contattaci", "Contact us", "Contacto", "Контакты", "联系我们"],
 title:["NCC e noleggio auto a Milano", "Chauffeur & car rental in Milan", "Alquiler de coches con y sin conductor en Milán", "Аренда автомобилей с водителем и без в Милане", "米兰专车服务与自驾租车"],
 description:["Dal 1993, noleggio auto con e senza conducente a Milano e Malpensa. Scopri i veicoli e chiedi un preventivo per il tuo viaggio.", "Chauffeur and self-drive rentals in Milan and Malpensa since 1993. Explore the fleet and request your quote.", "Alquiler de coches con y sin conductor en Milán y Malpensa desde 1993. Descubre la flota y pide un presupuesto para tu viaje.", "Аренда автомобилей с водителем и без в Милане и аэропорту Мальпенса с 1993 года. Выберите автомобиль и узнайте стоимость поездки.", "自1993年起，在米兰和马尔彭萨机场提供专车接送与自驾租车服务。浏览车型，获取行程报价。"],
 since:["Milano &nbsp;·&nbsp; Dal 1993", "Milan &nbsp;·&nbsp; Since 1993", "Milán &nbsp;·&nbsp; Desde 1993", "Милан &nbsp;·&nbsp; С 1993 года", "米兰 &nbsp;·&nbsp; 始于1993年"],
 hero:["Il lusso di<br>viaggiare.", "Travel in<br>style.", "Viaja con<br>estilo.", "Поездки<br>с комфортом.", "从容出行<br>尽享舒适"],
 subtitle:["Noleggio auto con e senza conducente<br>a Milano, in Italia e in Europa.", "Chauffeur services and self-drive rentals<br>in Milan, across Italy and Europe.", "Alquiler de coches con y sin conductor <br>en Milán, Italia y el resto de Europa.", "Аренда авто с водителем и без<br>в Милане, по Италии и Европе.", "专车服务与自驾租车，<br>覆盖米兰、意大利及欧洲各地。"],
 milan:["Milano", "Milan", "Milán", "Милан", "米兰"],
 ourServices:["I servizi", "Our services", "Nuestros servicios", "Наши услуги", "我们的服务"],
 choose:["Chi guida, lo scegli tu.", "Who drives is up to you.", "Tú eliges quién conduce.", "Вы решаете, кто за рулём.", "自驾或配司机，由您选择"],
 selfDesc:["Dalla city car al van, scegli il mezzo e decidi tu il ritmo del viaggio.", "From compact cars to vans, choose your vehicle and travel at your own pace.", "Desde un coche urbano hasta una furgoneta, elige el vehículo y viaja a tu ritmo.", "От компактного городского авто до минивэна. Выберите машину и путешествуйте в своём ритме.", "从城市小车到商务车，选择合适的车型，按自己的节奏出发。"],
 driverDesc:["Un autista dedicato per trasferimenti in aeroporto, viaggi di lavoro ed eventi.", "A dedicated chauffeur for airport transfers, business trips and events.", "Un conductor privado para traslados al aeropuerto, viajes de negocios y eventos.", "Персональный водитель для трансферов в аэропорт, деловых поездок и мероприятий.", "专属司机为您提供机场接送、商务出行及活动用车服务。"],
 viewCars:["Scopri i veicoli", "View vehicles", "Ver vehículos", "Выбрать автомобиль", "查看车型"],
 ourFleet:["La flotta", "The fleet", "Nuestra flota", "Наш автопарк", "我们的车队"],
 fromMilan:["Da Milano, in Europa.", "From Milan to Europe.", "Desde Milán a toda Europa.", "Из Милана по Европе.", "从米兰出发，畅游欧洲"],
 routes:["Dagli arrivi di Malpensa al centro di Milano, fino alle città europee. Scegli una delle tratte proposte o indicaci la tua destinazione.", "From Malpensa arrivals to central Milan and cities across Europe. Choose a suggested route or tell us your destination.", "Desde la terminal de llegadas de Malpensa hasta el centro de Milán y otras ciudades europeas. Elige una de las rutas sugeridas o dinos adónde quieres ir.", "Из аэропорта Мальпенса в центр Милана или в другие города Европы. Выберите один из маршрутов или укажите свой пункт назначения.", "从马尔彭萨机场到米兰市中心，或前往欧洲其他城市。您可以选择推荐路线，也可以告诉我们您的目的地。"],
 driverAlt:["Autista in completo nero e cravatta color lampone accanto a una berlina a Milano", "Chauffeur in a black suit and raspberry tie beside a sedan in Milan", "Conductor con traje negro y corbata color frambuesa junto a una berlina en Milán", "Водитель в чёрном костюме и малиновом галстуке рядом с седаном в Милане", "米兰，一位身穿黑色西装、系覆盆子红领带的司机站在轿车旁"],
 history:["In viaggio dal 1993.", "On the road since 1993.", "En ruta desde 1993.", "В пути с 1993 года.", "自1993年起，一路相伴"],
 historyText:["La storia di New One Limousine comincia ad Arsago Seprio, a pochi chilometri da Malpensa. Dal 1993 Antonio Deriu e il suo team accompagnano chi viaggia per lavoro, per una vacanza o per un’occasione speciale.", "New One Limousine began in Arsago Seprio, just a few kilometres from Malpensa. Since 1993, Antonio Deriu and his team have looked after travellers on business trips, holidays and special occasions.", "La historia de New One Limousine comenzó en Arsago Seprio, a pocos kilómetros de Malpensa. Desde 1993, Antonio Deriu y su equipo acompañan a quienes viajan por trabajo, por vacaciones o para celebrar una ocasión especial.", "История New One Limousine началась в Арсаго-Сеприо, в нескольких километрах от аэропорта Мальпенса. С 1993 года Антонио Дериу и его команда помогают клиентам организовать деловые поездки, путешествия и выезды на торжества.", "New One Limousine 的故事始于距马尔彭萨机场几公里的阿尔萨戈塞普里奥。自1993年以来，Antonio Deriu 和他的团队一直为商务差旅、度假及重要场合提供用车服务。"],
 plan:["Per organizzare il viaggio parli direttamente con noi. Partiamo dal tuo itinerario, dagli orari e dai bagagli per trovare il mezzo più adatto.", "Plan your journey directly with us. We match the vehicle to your itinerary, schedule and luggage.", "Organiza el viaje directamente con nosotros. Tendremos en cuenta tu itinerario, tus horarios y tu equipaje para elegir el vehículo más adecuado.", "Обсудите поездку напрямую с нами. Мы подберём автомобиль с учётом маршрута, расписания и количества багажа.", "您可以直接与我们沟通出行安排。我们会根据您的路线、时间和行李数量推荐合适的车型。"],
 where:["Dove ti portiamo?", "Where to?", "¿Adónde te llevamos?", "Куда поедем?", "您想去哪里？"],
 service:["Servizio", "Service", "Servicio", "Услуга", "服务类型"],
 vehicle:["Veicolo", "Vehicle", "Vehículo", "Автомобиль", "车型"],
 start:["Partenza", "Pick-up", "Recogida", "Место подачи", "出发地"],
 address:["Indirizzo o aeroporto", "Address or airport", "Dirección o aeropuerto", "Адрес или аэропорт", "地址或机场"],
 when:["Data e ora", "Pick-up date & time", "Fecha y hora", "Дата и время", "出发日期和时间"],
 fullname:["Nome e cognome", "Full name", "Nombre y apellidos", "Имя и фамилия", "姓名"],
 phone:["Telefono", "Phone", "Teléfono", "Телефон", "电话"],
 note:["Messaggio (facoltativo)", "Message (optional)", "Mensaje (opcional)", "Комментарий (необязательно)", "留言（选填）"],
 emailHint:["Si aprirà la tua app email con la richiesta da controllare e inviare a", "Check and send your request in your email app to", "Se abrirá tu aplicación de correo para que revises la solicitud y la envíes a", "В почтовом приложении проверьте запрос и отправьте его на адрес", "系统将打开邮件应用，请核对后发送至"],
 email:["Prepara email", "Create email", "Preparar correo", "Создать письмо", "撰写邮件"],
 copy:["Copia richiesta", "Copy request", "Copiar solicitud", "Скопировать запрос", "复制询价内容"],
 airport:["Malpensa", "Malpensa", "Malpensa", "Мальпенса", "马尔彭萨"],
 lake:["Lago di Como", "Lake Como", "Lago de Como", "Озеро Комо", "科莫湖"],
 any:["Nessuna preferenza", "No preference", "Sin preferencia", "Без предпочтений", "不限车型"],
 return:["Riconsegna", "Drop-off", "Devolución", "Возврат", "还车地点"],
 destination:["Destinazione", "Destination", "Destino", "Пункт назначения", "目的地"],
 returnPlace:["Luogo di riconsegna", "Drop-off location", "Lugar de devolución", "Место возврата", "请输入还车地点"],
 city:["Indirizzo o città", "Address or city", "Dirección o ciudad", "Адрес или город", "地址或城市"],
 returnDate:["Data e ora di riconsegna", "Return date & time", "Fecha y hora de devolución", "Дата и время возврата", "还车日期和时间"],
 passengers:["Passeggeri", "Passengers", "Pasajeros", "Пассажиры", "乘客人数"],
 invalid:["Scegli un orario successivo alla partenza.", "Choose a return time after departure.", "Elige una hora posterior a la recogida.", "Время возврата должно быть позже времени подачи.", "还车时间须晚于取车时间。"],
 greeting:["Buongiorno, vorrei un preventivo.", "Hello, I would like a quote.", "Hola, quisiera solicitar un presupuesto.", "Здравствуйте! Прошу рассчитать стоимость поездки.", "您好，我想咨询以下行程的报价。"],
 subject:["Richiesta preventivo", "Quote request", "Solicitud de presupuesto", "Запрос стоимости", "用车询价"],
 fallback:["Se l’app non si apre, copia la richiesta e incollala nella tua email.", "If your app does not open, copy the request and paste it into your email.", "Si la aplicación no se abre, copia la solicitud y pégala en tu correo.", "Если приложение не открылось, скопируйте запрос и вставьте его в письмо.", "如果邮件应用未打开，请复制询价内容并粘贴到邮件中。"],
 copied:["Richiesta copiata.", "Request copied.", "Solicitud copiada.", "Запрос скопирован.", "询价内容已复制。"],
 home:["Home", "Home", "Inicio", "Главная", "首页"],
 language:["Lingua", "Language", "Idioma", "Язык", "语言"],
 menu:["Menu", "Menu", "Menú", "Меню", "菜单"],
 privacy:["Privacy Policy", "Privacy Policy", "Política de privacidad", "Политика конфиденциальности", "隐私政策"],
 model:["Classe %", "%-Class", "Clase %", "%-Класс", "%级"],
 cities:[["Milano", "Venezia", "Firenze", "Roma", "Zurigo", "Nizza", "Parigi"], ["Milan", "Venice", "Florence", "Rome", "Zurich", "Nice", "Paris"], ["Milán", "Venecia", "Florencia", "Roma", "Zúrich", "Niza", "París"], ["Милан", "Венеция", "Флоренция", "Рим", "Цюрих", "Ницца", "Париж"], ["米兰", "威尼斯", "佛罗伦萨", "罗马", "苏黎世", "尼斯", "巴黎"]]
}
export function translate(lang){
 const index=languages.findIndex(l=>l.code===lang)
 if(index<0)throw Error('Unknown language '+lang)
 return Object.fromEntries(Object.entries(strings).map(([key,row])=>{
  if(!row[index])throw Error('Missing translation '+lang+' '+key)
  return [key,row[index]]
 }))
}
