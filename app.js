const DIRECTORY_URL = 'https://www.ntust.edu.tw/p/404-1000-88778.php?Lang=zh-tw';
const LIBRARY_HOURS_URL = 'https://library.ntust.edu.tw/p/412-1049-1962.php?Lang=zh-tw';

// Pin coordinates are percentages of the complete official map image, including its header and right-side index.
const BUILDINGS = [
  {
    code: 'AD', name: '行政大樓', english: 'ADMINISTRATION BUILDING', category: 'admin', categoryLabel: '行政服務', pin: true,
    x: 44, y: 69, short: '校務行政、註冊與教務服務',
    usage: '校務行政的主要服務據點。初次報到、註冊、教務或總務相關問題，可先從這棟大樓找起。',
    offices: ['校長室', '副校長室', '秘書室', '主計室', '人事室', '教務處', '總務處', '校史室'],
    floors: ['1F 註冊組', '2F 研究生教務組', '3F 出納組'],
    facilities: ['註冊與教務服務', '出納服務', '校史室'],
    hours: '各處室服務時間依單位公告；建議出發前先查看官網。',
    photo: 'https://www.general.ntust.edu.tw/var/file/54/1054/pictures/173/m/mczh-tw1920x600_small81250_287848254786.jpg',
    photoAlt: '臺科大行政大樓庭院與入口', photoCredit: '臺科大總務處',
    source: 'https://www.general.ntust.edu.tw/p/412-1054-164.php?Lang=en'
  },
  {
    code: 'S', name: '學生活動中心', english: 'STUDENT CENTER', category: 'admin', categoryLabel: '行政服務', pin: true,
    x: 22, y: 52, short: '學生事務與學生支持服務',
    usage: '學生生活與支持服務的核心地點。新生可在此尋找學生事務處及原住民族學生資源中心。',
    offices: ['學生事務處', '原住民族學生資源中心'],
    floors: ['官方配置說明未列出樓層，請洽各單位確認。'],
    facilities: ['學生事務服務', '學生支持資源'],
    hours: '各處室服務時間依單位公告。',
    source: DIRECTORY_URL
  },
  {
    code: 'GYM', name: '體育館', english: 'GYMNASIUM', category: 'sport', categoryLabel: '運動住宿', pin: true,
    x: 15, y: 47, short: '體育室與健康中心',
    usage: '校內運動與健康服務據點，設有體育室及衛生保健組（健康中心）。',
    offices: ['體育室', '衛生保健組（健康中心）'],
    floors: ['官方配置說明未列出樓層，請洽各單位確認。'],
    facilities: ['體育活動', '健康諮詢'],
    hours: '運動空間與健康中心的開放時間依公告或活動安排為準。',
    source: DIRECTORY_URL
  },
  {
    code: 'IB', name: '國際大樓', english: 'INTERNATIONAL BUILDING', category: 'admin', categoryLabel: '行政服務', pin: true,
    x: 52, y: 78, short: '國際事務、研究發展與語言服務',
    usage: '國際交流與多項校級服務集中地。交換、國際學生、語言學習及推廣教育相關需求，可優先查詢此棟。',
    offices: ['研究發展處', '國際事務處', '環安室', '語言中心', '推廣教育中心', '教學發展中心', '教務處綜合業務組', '學生學習中心學習討論室'],
    floors: ['4F 國際事務辦公室（依校園立體配置圖標示）'],
    facilities: ['國際大樓會議室', 'IB 展覽會場 A／B 區', '學生學習討論空間'],
    hours: '各處室與場地開放時間依單位公告或借用安排為準。',
    photo: 'https://www.general.ntust.edu.tw/var/file/54/1054/img/308/3.jpg',
    photoAlt: '臺科大國際大樓庭院', photoCredit: '臺科大總務處',
    source: 'https://www.general.ntust.edu.tw/p/412-1054-176.php?Lang=en'
  },
  {
    code: 'T3', name: '第三教學大樓', english: 'T3 TEACHING BUILDING', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 24, y: 44, short: '總務處保管與檔案服務',
    usage: '除教學空間外，也設有總務處保管組與檔案室。',
    offices: ['總務處保管組', '總務處檔案室'],
    floors: ['房間與樓層請以各單位最新資訊為準。'],
    facilities: ['教學空間', '總務檔案服務'],
    hours: '辦公時間依總務處及各單位公告。',
    source: DIRECTORY_URL
  },
  {
    code: 'IA', name: '醫揚大樓', english: 'IA BUILDING', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 9, y: 55, short: '產學合作、創新育成與研究中心',
    usage: '產學合作與創新研究據點，集合多個研究中心、創新育成及技術移轉服務。',
    offices: ['產學營運處', '創新育成中心', '企業服務中心', '智財技轉中心', '通識教育中心', '永續發展與校務研究中心'],
    floors: ['產學營運處智財技轉中心：IA 4F（依單位聯絡資訊）。'],
    facilities: ['研究中心', '創新育成服務', '產學合作諮詢'],
    hours: '各中心服務時間依單位公告。',
    source: 'https://ttc.ntust.edu.tw/p/412-1056-66.php?Lang=zh-tw'
  },
  {
    code: 'T1', name: '第一教學大樓', english: 'T1 TEACHING BUILDING', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 27, y: 78, short: '工程學院與自動化控制研究',
    usage: '工程學院與自動化及控制研究所的教學、研究與院務空間。',
    offices: ['工程學院', '自動化及控制研究所'],
    floors: ['院系辦公室與教室位置請以各單位公告為準。'],
    facilities: ['教室', '實驗與研究空間'],
    hours: '依課程、實驗室及院系辦公時間安排。',
    source: DIRECTORY_URL
  },
  {
    code: 'E1', name: '工程一館', english: 'ENGINEERING BUILDING I', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 33, y: 51, short: '機械工程與材料科學',
    usage: '工程領域的教學與實驗空間，主要進駐機械工程系及材料科學與工程系。',
    offices: ['機械工程系', '材料科學與工程系'],
    floors: ['系辦與實驗室樓層請以各單位聯絡資訊為準。'],
    facilities: ['教室', '工程實驗室', '研究空間'],
    hours: '依課程及實驗室管理規定開放。',
    source: DIRECTORY_URL
  },
  {
    code: 'E2', name: '工程二館', english: 'ENGINEERING BUILDING II', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 52, y: 60, short: '化學工程與營建工程',
    usage: '工程教學與研究大樓，化學工程系及營建工程系的主要據點。',
    offices: ['化學工程系', '營建工程系'],
    floors: ['系辦與實驗室樓層請以各單位聯絡資訊為準。'],
    facilities: ['教室', '工程實驗室', '研究空間'],
    hours: '依課程及實驗室管理規定開放。',
    source: DIRECTORY_URL
  },
  {
    code: 'MA', name: '管理大樓', english: 'MANAGEMENT BUILDING', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 51, y: 45, short: '管理學院與管理相關系所',
    usage: '管理領域的教學、研究與院務空間，集合管理學院及多個管理相關系所。',
    offices: ['管理學院', '工業管理系', '企業管理系', '資訊管理系', '管理研究所'],
    floors: ['院系辦公室位置請以各單位聯絡資訊為準。'],
    facilities: ['教室', '研討空間', '院系服務'],
    hours: '依課程及各院系辦公時間安排。',
    source: DIRECTORY_URL
  },
  {
    code: 'EE', name: '電資館', english: 'ELECTRICAL AND COMPUTER ENGINEERING', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 54, y: 36, short: '電機、電子與光電領域',
    usage: '電機與資訊相關領域的教學研究空間，進駐電機工程系、電子工程系及光電工程研究所。',
    offices: ['電機工程系', '電子工程系', '光電工程研究所'],
    floors: ['系所與實驗室樓層請以各單位聯絡資訊為準。'],
    facilities: ['教室', '電子與電機實驗室', '研究空間'],
    hours: '依課程及實驗室管理規定開放。',
    source: DIRECTORY_URL
  },
  {
    code: 'T2', name: '第二教學大樓', english: 'T2 TEACHING BUILDING', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 58, y: 46, short: '電資學院教學與研究',
    usage: '電資學院的重要教學空間，亦設有校內餐飲服務。',
    offices: ['電資學院'],
    floors: ['院系辦公室樓層請以各單位聯絡資訊為準。'],
    facilities: ['教室', '第二教學大樓餐廳'],
    hours: '教學空間依課程安排；餐飲服務時間依店家公告。',
    source: DIRECTORY_URL
  },
  {
    code: 'RB', name: '綜合研究大樓', english: 'RESEARCH BUILDING', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 35, y: 78, short: '設計學院、建築系與研究空間',
    usage: '設計與建築領域的教學研究大樓，並有演講、會議及資訊服務空間。',
    offices: ['設計學院', '建築系', '設計系', '電子計算機中心'],
    floors: ['RB101 會議室；其他場地樓層依單位公告。'],
    facilities: ['國際會議室', '演講廳', '會議空間'],
    hours: '辦公室依單位時間；會議與演講空間依活動安排。',
    source: DIRECTORY_URL
  },
  {
    code: 'T4', name: '第四教學大樓', english: 'T4 TEACHING BUILDING', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 32, y: 68, short: '人文社會、外語與資訊工程',
    usage: '兼有人文、外語、師資培育與資訊工程相關教學研究單位。',
    offices: ['人文社會學院', '應用外語系', '數位學習與教育研究所', '師資培育中心', '資訊工程系'],
    floors: ['資訊工程系辦公室：T4-518（依系所聯絡資訊）。'],
    facilities: ['教室', '語言與人文教學空間'],
    hours: '依課程與各單位辦公時間安排。',
    source: 'https://csie-r.ntust.edu.tw/p/412-1038-10468.php'
  },
  {
    code: 'TR', name: '研揚大樓', english: 'TR BUILDING', category: 'study', categoryLabel: '教學研究', pin: true,
    x: 10, y: 75, short: '應用科技學院與跨域研究',
    usage: '應用科技領域的教學研究大樓，聚集多個研究所與跨領域學程。',
    offices: ['應用科技學院', '應用科技研究所', '醫學工程研究所', '科技管理研究所', '專利研究所', '應用科技學士學位學程'],
    floors: ['辦公室與研究空間位置請以各單位聯絡資訊為準。'],
    facilities: ['教室', '實驗室', '研究空間'],
    hours: '依課程及實驗室管理規定開放。',
    source: DIRECTORY_URL
  },
  {
    code: 'HYL', name: '浩揚實驗大樓', english: 'HAOYANG EXPERIMENTAL BUILDING', category: 'study', categoryLabel: '教學研究',
    short: '產學創新與 3D 列印研究',
    usage: '設有產學創新學院及臺灣高速 3D 列印研究中心。',
    offices: ['產學創新學院', '臺灣高速 3D 列印研究中心'],
    floors: ['樓層與參訪方式請洽相關單位。'],
    facilities: ['研究中心', '創新實驗空間'],
    hours: '依研究中心及活動安排開放。',
    source: DIRECTORY_URL
  },
  {
    code: 'LIB', name: '圖書館', english: 'LIBRARY', category: 'life', categoryLabel: '生活服務', pin: true,
    x: 40, y: 77, short: '藏書、自習、討論與資訊共享',
    usage: '校園重要的學習空間，提供借還書、閱覽、資訊共享、討論與學習中心等服務。',
    offices: ['圖書館'],
    floors: ['館內閱覽區、書庫及討論空間分布於多個樓層，詳見館方導覽。'],
    facilities: ['閱覽與自習空間', '借還書服務', '討論空間', '資訊共享空間'],
    hours: '學期中與寒暑假時段不同；週末及國定假日也可能調整，出發前查看館方最新公告。',
    photo: 'https://library.ntust.edu.tw/var/file/49/1049/img/1295/library.jpg',
    photoAlt: '臺科大圖書館入口', photoCredit: '臺科大圖書館',
    source: 'https://library.ntust.edu.tw/p/412-1049-115.php?Lang=en',
    hoursSource: LIBRARY_HOURS_URL
  },
  {
    code: 'AU', name: '視聽館', english: 'AUDIOVISUAL HALL', category: 'life', categoryLabel: '生活服務', pin: true,
    x: 30, y: 73, short: '視聽與校園活動空間',
    usage: '校園公共設施之一。場地用途、借用方式及開放狀況請以校方公告為準。',
    offices: ['視聽館'],
    floors: ['樓層與空間分布請洽場地管理單位。'],
    facilities: ['視聽及活動空間'],
    hours: '依活動與場地管理公告。',
    source: DIRECTORY_URL
  },
  {
    code: 'POOL', name: '游泳池', english: 'SWIMMING POOL', category: 'sport', categoryLabel: '運動住宿', pin: true,
    x: 14, y: 41, short: '校內游泳與水上運動設施',
    usage: '校內水上運動設施。入場資格、課程及使用時段可能依學期和活動調整。',
    offices: ['游泳池'],
    floors: ['請查看體育室公告了解使用規定。'],
    facilities: ['游泳與水上運動'],
    hours: '使用時段依體育室最新公告。',
    source: DIRECTORY_URL
  },
  {
    code: 'POST', name: '郵局', english: 'POST OFFICE', category: 'life', categoryLabel: '生活服務',
    short: '校內郵寄與郵務服務',
    usage: '校園郵務服務據點，可辦理日常郵寄相關需求。',
    offices: ['郵局'], floors: ['以現場標示為準。'], facilities: ['郵務服務'],
    hours: '服務時間依郵局公告。', source: DIRECTORY_URL
  },
  {
    code: 'SC1', name: '活動中心第一餐廳', english: 'STUDENT CENTER CAFETERIA I', category: 'life', categoryLabel: '生活服務',
    short: '校內餐飲與日常用餐',
    usage: '位於活動中心一帶的校內餐飲服務，適合在校園內用餐。',
    offices: ['活動中心第一餐廳'], floors: ['依現場標示。'], facilities: ['餐飲服務'],
    hours: '營業時間依店家及學期公告。', source: DIRECTORY_URL
  },
  {
    code: 'SC2', name: '活動中心第二餐廳', english: 'STUDENT CENTER CAFETERIA II', category: 'life', categoryLabel: '生活服務',
    short: '校內餐飲與日常用餐',
    usage: '校園餐飲地點之一，供師生與訪客用餐。',
    offices: ['活動中心第二餐廳'], floors: ['依現場標示。'], facilities: ['餐飲服務'],
    hours: '營業時間依店家及學期公告。', source: DIRECTORY_URL
  },
  {
    code: 'CAF3', name: '醫揚餐廳', english: 'IA CAFETERIA', category: 'life', categoryLabel: '生活服務',
    short: '醫揚大樓餐飲服務',
    usage: '位於醫揚大樓一帶的校內餐飲地點。',
    offices: ['醫揚餐廳'], floors: ['依現場標示。'], facilities: ['餐飲服務'],
    hours: '營業時間依店家公告。', source: DIRECTORY_URL
  },
  {
    code: 'CAF4', name: '第二教學大樓餐廳', english: 'T2 CAFETERIA', category: 'life', categoryLabel: '生活服務',
    short: 'T2 校內餐飲服務',
    usage: '位於第二教學大樓一帶的校內餐飲地點。',
    offices: ['第二教學大樓餐廳'], floors: ['依現場標示。'], facilities: ['餐飲服務'],
    hours: '營業時間依店家公告。', source: DIRECTORY_URL
  },
  {
    code: 'D1', name: '第一學生宿舍', english: 'DORMITORY I', category: 'sport', categoryLabel: '運動住宿', pin: true,
    x: 31, y: 36,
    short: '學生住宿與生活空間',
    usage: '校園住宿設施之一，住宿申請、訪客及門禁規定以住宿服務公告為準。',
    offices: ['第一學生宿舍'], floors: ['住宿空間與公共設施依宿舍管理規定。'], facilities: ['學生住宿'],
    hours: '宿舍門禁與訪客規定依學務處住宿服務公告。', source: DIRECTORY_URL
  },
  {
    code: 'D2', name: '第二學生宿舍', english: 'DORMITORY II', category: 'sport', categoryLabel: '運動住宿', pin: true,
    x: 48, y: 36,
    short: '學生住宿與生活空間',
    usage: '校園住宿設施之一，住宿申請、訪客及門禁規定以住宿服務公告為準。',
    offices: ['第二學生宿舍'], floors: ['住宿空間與公共設施依宿舍管理規定。'], facilities: ['學生住宿'],
    hours: '宿舍門禁與訪客規定依學務處住宿服務公告。', source: DIRECTORY_URL
  },
  {
    code: 'D3', name: '第三學生宿舍', english: 'DORMITORY III', category: 'sport', categoryLabel: '運動住宿', pin: true,
    x: 40, y: 36,
    short: '學生住宿與生活空間',
    usage: '校園住宿設施之一，住宿申請、訪客及門禁規定以住宿服務公告為準。',
    offices: ['第三學生宿舍'], floors: ['住宿空間與公共設施依宿舍管理規定。'], facilities: ['學生住宿'],
    hours: '宿舍門禁與訪客規定依學務處住宿服務公告。', source: DIRECTORY_URL
  },
  {
    code: 'IH', name: '國際會館', english: 'INTERNATIONAL HOUSE', category: 'sport', categoryLabel: '運動住宿',
    short: '國際住宿與接待空間',
    usage: '校內住宿與接待設施，房型、入住資格及服務依會館公告。',
    offices: ['國際會館一館', '國際會館二館'], floors: ['依會館資訊與入住安排。'], facilities: ['住宿與接待'],
    hours: '入住及服務時間依國際會館公告。', source: DIRECTORY_URL
  }
];

const state = { filter: 'all', search: '', selected: null };
const grid = document.getElementById('building-grid');
const pins = document.getElementById('map-pins');
const detailWelcome = document.getElementById('detail-welcome');
const detailContent = document.getElementById('detail-content');
const searchInput = document.getElementById('building-search');
const resultsCount = document.getElementById('results-count');
const mapCount = document.getElementById('map-count');
const emptyState = document.getElementById('empty-state');
const mapImage = document.getElementById('campus-map');
const mapFrame = document.querySelector('.map-frame');

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const titleCaseEnglish = (value) => String(value).toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

function matches(building) {
  const matchesFilter = state.filter === 'all' || building.category === state.filter;
  const searchable = [building.code, building.name, building.english, building.short, building.usage,
    ...building.offices, ...building.facilities].join(' ').toLowerCase();
  return matchesFilter && searchable.includes(state.search.toLowerCase());
}

function renderCards() {
  const visible = BUILDINGS.filter(matches);
  grid.innerHTML = visible.map((building) => (
    '<button class="building-card' + (state.selected === building.code ? ' is-selected' : '') + '" type="button" data-select="' + escapeHTML(building.code) + '" aria-pressed="' + (state.selected === building.code) + '">' +
      '<span class="card-top"><span class="card-category">' + escapeHTML(building.categoryLabel) + '</span><span class="card-code">' + escapeHTML(building.code) + '</span></span>' +
      '<strong class="card-title">' + escapeHTML(building.name) + '</strong>' +
      '<span class="card-description">' + escapeHTML(building.short) + '</span>' +
      '<span class="card-bottom"><span>' + building.offices.length + ' 個單位／服務</span><span class="card-arrow" aria-hidden="true">↗</span></span>' +
    '</button>'
  )).join('');
  resultsCount.textContent = state.search || state.filter !== 'all'
    ? '顯示 ' + visible.length + ' 個地點'
    : '校園地點共 ' + visible.length + ' 處';
  emptyState.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
}

function renderPins() {
  const pinned = BUILDINGS.filter((building) => building.pin);
  pins.innerHTML = pinned.map((building) => {
    const visible = matches(building);
    return '<button class="map-pin' + (visible ? '' : ' is-filtered') + (state.selected === building.code ? ' is-selected' : '') + '" type="button" data-select="' + escapeHTML(building.code) + '" data-category="' + escapeHTML(building.category) + '" style="--x:' + building.x + '%;--y:' + building.y + '%" aria-label="' + escapeHTML(building.name) + '，' + escapeHTML(building.short) + '" aria-pressed="' + (state.selected === building.code) + '">' +
      '<span class="pin-code">' + escapeHTML(building.code) + '</span><span>' + escapeHTML(building.name) + '</span></button>';
  }).join('');
  mapCount.textContent = pinned.length + ' 個地圖標記';
}

function detailList(title, values) {
  return '<section class="detail-section"><h4>' + title + '</h4><ul>' + values.map((item) => '<li>' + escapeHTML(item) + '</li>').join('') + '</ul></section>';
}

function renderDetail(building) {
  if (!building) {
    detailContent.hidden = true;
    detailWelcome.hidden = false;
    return;
  }
  detailWelcome.hidden = true;
  detailContent.hidden = false;
  const photo = building.photo
    ? '<img class="detail-photo" src="' + escapeHTML(building.photo) + '" alt="' + escapeHTML(building.photoAlt || building.name) + '" loading="lazy" referrerpolicy="no-referrer"><p class="detail-photo-note">校方公開照片 · ' + escapeHTML(building.photoCredit || '臺科大') + '</p>'
    : '<div class="detail-photo photo-placeholder"><span>' + escapeHTML(building.code) + '</span><small>校園實景照待補</small></div>';
  const hoursLink = building.hoursSource ? '<a href="' + escapeHTML(building.hoursSource) + '" target="_blank" rel="noreferrer">最新開放時間 ↗</a>' : '';
  detailContent.innerHTML =
    '<div class="detail-top"><div><span class="detail-code">' + escapeHTML(building.code) + ' / ' + escapeHTML(building.categoryLabel) + '</span><h3 class="detail-name">' + escapeHTML(building.name) + '</h3><span class="detail-en">' + escapeHTML(titleCaseEnglish(building.english)) + '</span></div><button type="button" class="detail-close" data-close-detail aria-label="關閉介紹">×</button></div>' +
    photo +
    '<p class="detail-summary">' + escapeHTML(building.usage) + '</p>' +
    detailList('進駐處室', building.offices) +
    detailList('樓層與設施', building.floors.concat(building.facilities)) +
    '<section class="detail-section"><h4>開放時間</h4><p class="detail-hours">' + escapeHTML(building.hours) + '</p></section>' +
    '<div class="detail-footer"><a href="' + escapeHTML(building.source || DIRECTORY_URL) + '" target="_blank" rel="noreferrer">查看校方資訊 ↗</a>' + hoursLink + '</div>';
}

function selectBuilding(code) {
  const building = BUILDINGS.find((entry) => entry.code === code);
  if (!building) return;
  state.selected = code;
  renderCards();
  renderPins();
  renderDetail(building);
}

document.addEventListener('click', (event) => {
  const select = event.target.closest('[data-select]');
  if (select) {
    selectBuilding(select.dataset.select);
    return;
  }
  if (event.target.closest('[data-close-detail]')) {
    state.selected = null;
    renderCards();
    renderPins();
    renderDetail(null);
  }
});

document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    state.filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((item) => item.classList.toggle('is-active', item === button));
    renderCards();
    renderPins();
  });
});

searchInput.addEventListener('input', () => {
  state.search = searchInput.value.trim();
  renderCards();
  renderPins();
});

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === 'Escape' && document.activeElement === searchInput) {
    searchInput.value = '';
    state.search = '';
    renderCards();
    renderPins();
    searchInput.blur();
  }
});

mapImage.addEventListener('error', () => {
  mapFrame.classList.add('is-map-missing');
  document.getElementById('map-load-note').hidden = false;
});

renderCards();
renderPins();
