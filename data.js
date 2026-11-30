/* Данные учебной витрины. Цены, остатки и зоны заданы для демонстрации. */
const categories = [
  {id: 'all', name: 'Все товары', icon: 'grid'},
  {id: 'fruit', name: 'Фрукты и ягоды', icon: 'apple'},
  {id: 'dairy', name: 'Молочные продукты', icon: 'milk'},
  {id: 'bread', name: 'Хлеб и выпечка', icon: 'bread'},
  {id: 'ready', name: 'Готовая еда', icon: 'dish'},
  {id: 'pantry', name: 'Бакалея', icon: 'jar'}
];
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
  {id:'puree', name:'Пюре из фруктов с йогуртом', brand:'ФрутоНяня', cat:'ready', price:75, size:90, unit:'г', ingredients:'Яблоко, груша, банан и персик в виде пюре, йогурт.', tags:['sugar'], source:'https://frutonyanya.ru/fruit-purees/catalog-fruit-purees/myagkaya-upakovka/yabloko-grusha-banan-persik-yogurt/', note:'Производитель указывает, что в продукте есть природные сахара. Иллюстрация условная.'}
];
const zones = [
  {id:'center', address:'Невский пр., 28', district:'Санкт-Петербург, Центральный район', time:'15–25 мин', fee:0, minimum:300, absent:['blueberry']},
  {id:'petro', address:'Каменноостровский пр., 12', district:'Санкт-Петербург, Петроградский район', time:'25–35 мин', fee:49, minimum:450, absent:['strawberry']},
  {id:'outside', address:'ул. Шувалова, 7', district:'Мурино, Ленинградская область', time:null, fee:null, minimum:null, absent:[]}
];
const recipes = [
  {id:'syrniki-berries', title:'Сырники с клубникой', image:'breakfast', time:'10 минут', portions:'2 порции',
   intro:'Готовые творожные сырники с ягодами и густым йогуртом.',
   items:[{label:'Основа', portion:'240 г', choices:['syrniki']},{label:'Ягоды', portion:'120 г', choices:['strawberry','blueberry','banana']},{label:'Для подачи', portion:'80 г', choices:['yogurt','curd']}],
   steps:['Разогрейте готовые сырники по инструкции на упаковке.','Вымойте ягоды. Если выбрали банан, очистите его и нарежьте.','Разложите сырники по тарелкам, сверху добавьте йогурт или творог и выбранные фрукты.']},
  {id:'overnight', title:'Ленивая овсянка с ягодами', image:'overnight', time:'10 минут + ночь', portions:'2 порции',
   intro:'С вечера смешайте хлопья с молоком, а утром добавьте фрукты.',
   items:[{label:'Хлопья',portion:'100 г',choices:['oats']},{label:'Молоко',portion:'250 мл',choices:['milk']},{label:'Фрукты',portion:'100 г',choices:['banana','apples']},{label:'Ягоды',portion:'80 г',choices:['blueberry','strawberry']}],
   steps:['Соедините хлопья с молоком в закрывающейся ёмкости.','Уберите в холодильник на ночь.','Перед подачей нарежьте фрукты и добавьте ягоды.']},
  {id:'toast', title:'Тосты с творогом и яблоком', image:'toast', time:'12 минут', portions:'2 порции',
   intro:'Хрустящий хлеб, нежный творог и тонкие ломтики яблока.',
   items:[{label:'Хлеб',portion:'120 г',choices:['bread','croissant']},{label:'Начинка',portion:'100 г',choices:['curd','yogurt']},{label:'Фрукты',portion:'120 г',choices:['apples','banana']}],
   steps:['Нарежьте хлеб или разрежьте круассан и слегка подсушите.','Распределите по основе творог или густой йогурт.','Нарежьте выбранный фрукт тонкими ломтиками и выложите сверху.']}
];
const faq = [
  ['Как узнать срок и стоимость доставки?', 'Нажмите на адрес над главным баннером. Для каждого учебного адреса указаны интервал, стоимость и минимальная сумма заказа. Они повторяются в корзине.'],
  ['Почему товар недоступен?', 'В демонстрационных районах разные остатки. Для рецепта откройте список замен. Если товар уже в корзине, измените адрес или удалите его перед оформлением.'],
  ['Как устроена оплата?', 'Это учебная витрина. Кнопка подтверждения создаёт пример заказа в этом браузере. Вводить данные карты не требуется.'],
  ['Что делать, если возникла проблема?', 'В этом разделе можно оформить учебное обращение и найти его в истории на устройстве. Для реального заказа используйте поддержку официального сервиса.']
];
