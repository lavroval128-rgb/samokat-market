/* Данные учебной витрины. Цены, остатки и зоны заданы для демонстрации. */
const categories = [
  {id:'all', name:'Все товары'},
  {id:'fruit', name:'Фрукты и ягоды', image:'strawberry', color:'#ffe8ed'},
  {id:'vegetables', name:'Овощи и зелень', image:'tomatoes', color:'#e4f0dc'},
  {id:'dairy', name:'Молочные продукты', image:'milk', color:'#e0edf7'},
  {id:'bread', name:'Хлеб и выпечка', image:'croissant', color:'#ffedcf'},
  {id:'ready', name:'Готовая еда', image:'syrniki', color:'#eee3f9'},
  {id:'pantry', name:'Бакалея', image:'penne', color:'#f9edcf'},
  {id:'drinks', name:'Напитки', image:'juice', color:'#ffe4d5'}
];
const breakfastSelection = ['syrniki','strawberry','croissant','milk','yogurt','banana','oats','bread'];
const dietLabels = {sugar: 'Без добавленного сахара', lactose: 'Без лактозы'};
const products = [
  {id:'syrniki', name:'Сырники творожные', cat:'ready', price:189, size:240, unit:'г', ingredients:'Творог, пшеничная мука, яйцо, сахар, растительное масло, соль.', note:'Готовые сырники. Перед подачей разогрейте по инструкции на упаковке.'},
  {id:'strawberry', name:'Клубника свежая', cat:'fruit', price:249, size:250, unit:'г', ingredients:'Клубника.', note:'Вымойте ягоды перед подачей.'},
  {id:'yogurt', name:'Йогурт греческий', cat:'dairy', price:99, size:200, unit:'г', ingredients:'Молоко, закваска.', note:'Густой йогурт для завтрака или заправки.'},
  {id:'croissant', name:'Круассан сливочный', cat:'bread', price:89, size:80, unit:'г', ingredients:'Пшеничная мука, сливочное масло, молоко, сахар, дрожжи, соль.', note:'Слоёная выпечка к утреннему кофе.'},
  {id:'milk', name:'Молоко безлактозное 1,5%', brand:'Простоквашино', cat:'dairy', price:119, size:970, unit:'мл', ingredients:'Нормализованное молоко.', tags:['lactose'], source:'https://prostokvashino.ru/product/moloko-bezlaktoznoe-1-5-970-ml/', note:'Безлактозное молоко «Простоквашино». Иллюстрация условная.'},
  {id:'curd', name:'Творог рассыпчатый', cat:'dairy', price:129, size:200, unit:'г', ingredients:'Молоко, закваска.', note:'Подходит для тостов и подачи с ягодами.'},
  {id:'bread', name:'Хлеб на закваске', cat:'bread', price:139, size:400, unit:'г', ingredients:'Пшеничная мука, ржаная мука, вода, закваска, соль.', note:'Небольшая буханка с плотным мякишем.'},
  {id:'banana', name:'Бананы', cat:'fruit', price:89, size:500, unit:'г', ingredients:'Бананы.', note:'Спелые фрукты для каши и йогурта.'},
  {id:'apples', name:'Яблоки зелёные', cat:'fruit', price:109, size:600, unit:'г', ingredients:'Яблоки.', note:'Хрустящие яблоки с кислинкой.'},
  {id:'blueberry', name:'Голубика свежая', cat:'fruit', price:199, size:125, unit:'г', ingredients:'Голубика.', note:'Свежие ягоды для завтрака.'},
  {id:'oats', name:'Хлопья овсяные', cat:'pantry', price:79, size:400, unit:'г', ingredients:'Овсяные хлопья.', note:'Для каш и завтраков с замачиванием.'},
  {id:'puree', name:'Пюре из фруктов с йогуртом', brand:'ФрутоНяня', cat:'ready', price:75, size:90, unit:'г', ingredients:'Яблоко, груша, банан и персик в виде пюре, йогурт.', tags:['sugar'], source:'https://frutonyanya.ru/fruit-purees/catalog-fruit-purees/myagkaya-upakovka/yabloko-grusha-banan-persik-yogurt/', note:'Производитель указывает, что в продукте есть природные сахара. Иллюстрация условная.'},
  {id:'tomatoes', photoColor:'#f1eae7', name:'Томаты черри на ветке', cat:'vegetables', price:149, size:250, unit:'г', ingredients:'Томаты черри.', note:'Подходят для тостов, салата и пасты.'},
  {id:'mozzarella', photoColor:'#f1e8e6', name:'Моцарелла мини', cat:'dairy', price:179, size:125, unit:'г', ingredients:'Молоко, закваска, молокосвёртывающий фермент, соль.', note:'Небольшие шарики сыра в рассоле.'},
  {id:'penne', photoColor:'#f2eae7', name:'Паста пенне', cat:'pantry', price:109, size:450, unit:'г', ingredients:'Мука из твёрдых сортов пшеницы, вода.', note:'Короткая паста с ребристой поверхностью.'},
  {id:'basil', photoColor:'#f2eae8', name:'Базилик зелёный', cat:'vegetables', price:89, size:30, unit:'г', ingredients:'Базилик.', note:'Добавьте свежие листья перед подачей.'},
  {id:'avocado', photoColor:'#f2eae9', name:'Авокадо Хасс', cat:'fruit', price:169, size:250, unit:'г', ingredients:'Авокадо.', note:'Спелая мякоть подходит для тостов.'},
  {id:'juice', photoColor:'#f3ebe8', name:'Сок апельсиновый', cat:'drinks', price:139, size:330, unit:'мл', ingredients:'Апельсиновый сок.', note:'Небольшая бутылка сока к завтраку.'}
];
const zones = [
  {id:'center', address:'Невский пр., 28', district:'Санкт-Петербург, Центральный район', time:'15–25 мин', fee:0, minimum:300, absent:['blueberry']},
  {id:'petro', address:'Каменноостровский пр., 12', district:'Санкт-Петербург, Петроградский район', time:'25–35 мин', fee:49, minimum:450, absent:['strawberry']},
  {id:'outside', address:'ул. Шувалова, 7', district:'Мурино, Ленинградская область', time:null, fee:null, minimum:null, absent:[]}
];
const recipes = [
  {id:'syrniki-berries', title:'Сырники с клубникой', image:'breakfast', time:'10 минут', baseServings:2,
   intro:'Готовые творожные сырники с ягодами и густым йогуртом.',
   items:[{label:'Основа', amount:240,unit:'г', choices:['syrniki']},{label:'Ягоды', amount:120,unit:'г', choices:['strawberry','blueberry','banana']},{label:'Для подачи', amount:80,unit:'г', choices:['yogurt','curd']}],
   steps:['Разогрейте готовые сырники по инструкции на упаковке.','Вымойте ягоды. Если выбрали банан, очистите его и нарежьте.','Разложите сырники по тарелкам, сверху добавьте йогурт или творог и выбранные фрукты.']},
  {id:'overnight', title:'Ленивая овсянка с ягодами', image:'overnight', time:'10 минут + ночь', baseServings:2,
   intro:'С вечера смешайте хлопья с молоком, а утром добавьте фрукты.',
   items:[{label:'Хлопья',amount:100,unit:'г',choices:['oats']},{label:'Молоко',amount:250,unit:'мл',choices:['milk']},{label:'Фрукты',amount:100,unit:'г',choices:['banana','apples']},{label:'Ягоды',amount:80,unit:'г',choices:['blueberry','strawberry']}],
   steps:['Соедините хлопья с молоком в закрывающейся ёмкости.','Уберите в холодильник на ночь.','Перед подачей нарежьте фрукты и добавьте ягоды.']},
  {id:'toast', title:'Тосты с творогом и яблоком', image:'toast', time:'12 минут', baseServings:2,
   intro:'Хрустящий хлеб, нежный творог и тонкие ломтики яблока.',
   items:[{label:'Хлеб',amount:120,unit:'г',choices:['bread','croissant']},{label:'Начинка',amount:100,unit:'г',choices:['curd','yogurt']},{label:'Фрукты',amount:120,unit:'г',choices:['apples','banana']}],
   steps:['Нарежьте хлеб или разрежьте круассан и слегка подсушите.','Распределите по основе творог или густой йогурт.','Нарежьте выбранный фрукт тонкими ломтиками и выложите сверху.']},
  {id:'pasta', title:'Паста с томатами', image:'pasta-bowl', time:'20 минут', baseServings:2,
   intro:'Пенне с тёплыми томатами черри, моцареллой и свежим базиликом.',
   items:[{label:'Паста',amount:180,unit:'г',choices:['penne']},{label:'Томаты',amount:200,unit:'г',choices:['tomatoes']},{label:'Сыр',amount:100,unit:'г',choices:['mozzarella','curd']},{label:'Зелень',amount:8,unit:'г',choices:['basil']}],
   steps:['Сварите пенне по инструкции на упаковке. Немного воды от варки оставьте для соуса.','Разрежьте черри, прогрейте в сковороде с несколькими ложками воды от пасты.','Добавьте пенне, перемешайте. Перед подачей разложите выбранный сыр и базилик.']},
  {id:'avocado-toasts', title:'Тосты с авокадо и черри', image:'avocado-toast', time:'12 минут', baseServings:2,
   intro:'Зелёный авокадо и сочные помидоры на горячих ломтиках хлеба.',
   items:[{label:'Хлеб',amount:120,unit:'г',choices:['bread','croissant']},{label:'Авокадо',amount:150,unit:'г',choices:['avocado']},{label:'Томаты',amount:100,unit:'г',choices:['tomatoes']}],
   steps:['Подсушите хлеб. Если выбрали круассан, разрежьте его вдоль.','Удалите косточку авокадо и разомните мякоть вилкой.','Распределите авокадо по тостам и добавьте нарезанные томаты.']}
];
const faq = [
  ['Как узнать срок и стоимость доставки?', 'Нажмите на адрес над главным баннером. Для каждого учебного адреса указаны интервал, стоимость и минимальная сумма заказа. Они повторяются в корзине.'],
  ['Почему товар недоступен?', 'В демонстрационных районах разные остатки. Для рецепта откройте список замен. Если товар уже в корзине, измените адрес или удалите его перед оформлением.'],
  ['Как устроена оплата?', 'Это учебная витрина. Кнопка подтверждения создаёт пример заказа в этом браузере. Вводить данные карты не требуется.'],
  ['Что делать, если возникла проблема?', 'В этом разделе можно оформить учебное обращение и найти его в истории на устройстве. Для реального заказа используйте поддержку официального сервиса.']
];
