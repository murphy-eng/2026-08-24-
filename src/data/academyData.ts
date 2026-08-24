import { Branch, Course, HonorStudent, Faculty } from '../types';

export const BRANCHES_DATA: Branch[] = [
  {
    id: 'nankang',
    name: '南港分校',
    address: '臺北市南港區忠孝東路六段442-1號3樓',
    phone: '(02)2653-7118',
    transit: '捷運昆陽站 4 號出口步行約 3 分鐘',
    mapUrl: 'https://maps.google.com/?q=臺北市南港區忠孝東路六段442-1號',
    features: ['高國中全科升學輔導', '雙師智能測評系統', '一對一個別指導教室', '自習VIP自律自習室']
  },
  {
    id: 'academia',
    name: '中研本校',
    address: '臺北市南港區研究院路二段22號',
    phone: '(02)2783-8399',
    transit: '中央研究院公車站牌旁 / 誠正國中正對面',
    mapUrl: 'https://maps.google.com/?q=臺北市南港區研究院路二段22號',
    features: ['國小扎根奠基旗艦館', '國中會考頂尖衝刺班', '實驗科學探索教室', '全方位課後督導']
  },
  {
    id: 'muzha',
    name: '木柵分校',
    address: '臺北市文山區開元街1號',
    phone: '(02)2937-8399',
    transit: '文山行政中心步行 2 分鐘 / 木柵國中旁',
    mapUrl: 'https://maps.google.com/?q=臺北市文山區開元街1號',
    features: ['高中學測/分科特訓班', '文山區升學榜首搖籃', '個別化學習進度診斷', '家長雲端聯絡簿']
  }
];

export const COURSES_DATA: Course[] = [
  {
    id: 'high-school',
    title: '高一 / 高二 / 高三 升學專班',
    gradeBadge: '高中部',
    badgeBg: 'bg-primary',
    description: '針對108課綱，提供全方位素養導向教學與精準題庫訓練。',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AEtjO1VnhOuENQIQrf4crYKvvBPOMAPYwfTDv9LTvFadayEcEg4GA5Mpb1wiVD9ISNtUM5m3kcWAIfNwp-3CUgf4dyWG-qgdQ0uI0S9HFmutOqF5biZfqE_iS3RmNfoZ5vU1Y66JqV0CUss4RooeU2Ko_lYJ4U_ZtsugBKbjDQXqhQH9jSNei71Lu4b3RvKxJMgC-wRzOZAitJ4iaxT-4XtWM1joIeM5R6x5FOWVIA7Mp5kPv8rJbWYAhqT5e2c',
    colSpan: 'md:col-span-2',
    details: [
      '學測五標全面升級：國文素養閱讀、英文克漏字與寫作、數A/數B分軌教學、自然探究與實作、社會跨科統整。',
      '高中分科測驗頂尖衝刺：數甲、物理、化學、生物高分實力養成。',
      '學習歷程檔案輔導：專題研究引導、大學科系探索面試講座。',
      'AI 智能測評題庫：精準分析弱點章節，每週動態出題加強。'
    ],
    features: ['108課綱素養題庫', '名師線上線下雙效學習', '專屬課後輔導導師', '學測模擬考全真演練']
  },
  {
    id: 'junior-high',
    title: '會考衝刺班',
    gradeBadge: '國中部',
    badgeBg: 'bg-primary',
    description: '國七八九年級全科加強，國三會考衝刺 5A++ 精準培訓。',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AEtjO1Xp1IciIq2VCBocd7YdiG6NB_YVYzkIRD0sl9poaTMna8kVGVxqBochzFaN3SeTB3HR41VsHM_2pQdOpKeEjq-P2Fw_P6sobycFi0zY696_8thcUT6j7PlFLcblJS7Iaw5KOHCVW1h6Ra8X21YuG4BEl8UutzgUPLBD04MXaYHtwqQRKkYmDfDjj7_CBFhGpg4H0fS-xaW7tOZvfkSXRQ1j0DiAZKNN-gs7mkaLrtEn_Uv-WL3qw6N4Gxv8',
    colSpan: 'md:col-span-1',
    details: [
      '會考考點大透析：歷屆會考基測趨勢預測與高頻錯題集結。',
      '國英數自社全科鞏固：每週定期段考模擬，實力穩步提升。',
      '會考作文六級分實戰訓練：邏輯論述與優質修辭技巧傳授。',
      '週考排名即時回饋：全國常模對照，讓學生明確知曉競爭定位。'
    ],
    features: ['會考滿分師資', '分章節重點整理', '考前黑馬集訓營', '段考前總複習班']
  },
  {
    id: 'elementary',
    title: '扎根奠基班',
    gradeBadge: '國小部',
    badgeBg: 'bg-blue-900',
    description: '培養良好學習習慣與基礎學科能力。',
    tags: ['胡適分校', '埔墘分校'],
    colSpan: 'md:col-span-1',
    details: [
      '國小數學思維啟發：幾何空間、邏輯推理、生活數學素養題型。',
      '閱讀理解與寫作啟蒙：精選名家篇章導讀，建立自主閱讀習慣。',
      '自然科學動手做實驗：實作觀察引發對自然科學的好奇心。',
      '小六升國中銜接先修：提前佈局國中課程，自信接軌不卡關。'
    ],
    features: ['良好學習習慣塑造', '小班制個別關懷', '課後輔導耐心陪伴', '多元興趣探索']
  },
  {
    id: 'tutoring',
    title: '真好學個別指導',
    gradeBadge: '個別指導',
    badgeBg: 'bg-amber-600',
    description: '針對學生個別差異，提供一對一或一對四的高效專屬輔導，精準解決學習盲點。',
    colSpan: 'md:col-span-2',
    details: [
      '量身客製學習計畫：依據入學檢測成績與學校進度，制定個人化專屬教案。',
      '隨問隨答即時解惑：突破大班制無法發問的盲點，掌握每一個思考節點。',
      '彈性排課與補課：因應學生校隊或特殊作息靈活調整上課時間。',
      '學習盲點追蹤管理：雲端記錄每次錯題，定期產出學習成效雷達圖。'
    ],
    features: ['1對1 / 1對4精緻教學', '客製化專屬進度', '盲點精準診斷', '定期學習成效報告']
  }
];

export const HONOR_STUDENTS: HonorStudent[] = [
  { id: '1', name: '黃○洋', originSchool: '興雅國中', admittedSchool: '臺北市立建國高級中學', category: '國中會考', year: '115', highlight: true },
  { id: '2', name: '王○菱', originSchool: '仁愛國中', admittedSchool: '臺北市立第一女子高級中學', category: '國中會考', year: '115', highlight: true },
  { id: '3', name: '江○維', originSchool: '南港國中', admittedSchool: '國立臺灣師範大學附屬高級中學', category: '國中會考', year: '115', highlight: true },
  { id: '4', name: '汪○圻', originSchool: '南港國中', admittedSchool: '國立臺灣師範大學附屬高級中學', category: '國中會考', year: '115', highlight: true },
  { id: '5', name: '鄭○晉', originSchool: '誠正國中', admittedSchool: '臺北市立成功高級中學', category: '國中會考', year: '115', highlight: true },
  { id: '6', name: '尤○瑀', originSchool: '南港國中', admittedSchool: '臺北市立中山女子高級中學', category: '國中會考', year: '115', highlight: true },
  { id: '7', name: '劉○棋', originSchool: '木柵國中', admittedSchool: '臺北市立中山女子高級中學', category: '國中會考', year: '115', highlight: true },
  { id: '8', name: '余○愷', originSchool: '誠正國中', admittedSchool: '臺北市立松山高級中學', category: '國中會考', year: '115' },
  { id: '9', name: '林○姍', originSchool: '南港國中', admittedSchool: '臺北市立松山高級中學', category: '國中會考', year: '115' },
  { id: '10', name: '謝○臻', originSchool: '政大附中', admittedSchool: '國立政治大學附屬高級中學', category: '國中會考', year: '115' },
  { id: '11', name: '郭○彤', originSchool: '再興國中', admittedSchool: '國立政治大學附屬高級中學', category: '國中會考', year: '115' },
  { id: '12', name: '陳○瑋', originSchool: '信義國中', admittedSchool: '臺北市立大同高級中學', category: '國中會考', year: '115' },
  { id: '13', name: '羅○翔', originSchool: '誠正國中', admittedSchool: '臺北市立大同高級中學', category: '國中會考', year: '115' },
  { id: '14', name: '黃○睿', originSchool: '誠正國中', admittedSchool: '臺北市立中崙高級中學', category: '國中會考', year: '115' },
  { id: '15', name: '林○敬', originSchool: '誠正國中', admittedSchool: '臺北市立麗山高級中學', category: '國中會考', year: '115' },
  { id: '16', name: '黃○晴', originSchool: '南港國中', admittedSchool: '臺北市立麗山高級中學', category: '國中會考', year: '115' },
  { id: '17', name: '曾○翔', originSchool: '南港國中', admittedSchool: '臺北市立麗山高級中學', category: '國中會考', year: '115' },
  { id: '18', name: '柯○樵', originSchool: '誠正國中', admittedSchool: '臺北市立麗山高級中學', category: '國中會考', year: '115' },
  { id: '19', name: '李○寬', originSchool: '誠正國中', admittedSchool: '臺北市立內湖高級中學', category: '國中會考', year: '115' },
  { id: '20', name: '許○恩', originSchool: '南港國中', admittedSchool: '臺北市立內湖高級中學', category: '國中會考', year: '115' },
  { id: '21', name: '葉○安', originSchool: '靜修高中', admittedSchool: '臺北市立景美女子高級中學', category: '國中會考', year: '115' },
  { id: '22', name: '張○辰', originSchool: '建國中學', admittedSchool: '國立臺灣大學 資訊工程學系', category: '高中學測', year: '115', highlight: true },
  { id: '23', name: '陳○霖', originSchool: '北一女中', admittedSchool: '國立臺灣大學 醫學系', category: '高中學測', year: '115', highlight: true },
  { id: '24', name: '林○宇', originSchool: '師大附中', admittedSchool: '國立清華大學 電機工程學系', category: '高中學測', year: '115', highlight: true },
  { id: '25', name: '蔡○恩', originSchool: '成功高中', admittedSchool: '國立陽明交通大學 電子物理學系', category: '高中學測', year: '115', highlight: true },
  { id: '26', name: '吳○萱', originSchool: '中山女高', admittedSchool: '國立成功大學 建築學系', category: '高中學測', year: '115' },
  { id: '27', name: '周○宏', originSchool: '松山高中', admittedSchool: '國立政治大學 財務管理學系', category: '高中學測', year: '115' }
];

export const FACULTY_DATA: Faculty[] = [
  {
    id: 'liu',
    name: '劉益和 院長',
    subject: '教育戰略 / 智能教學總策劃',
    title: '劉益和教育學院創辦人',
    education: '國立臺灣大學 碩士 / 赴美教育科技進修',
    experience: '深耕補教產業逾 25 年，輔導數萬名學生考取建中、北一女與台成清交政。致力於將科技測評與傳統精緻教學深度融合。',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    intro: '「教育不是注滿一桶水，而是點燃一把火。我們用精準科技，讓每個孩子看見屬於自己的無限潛能。」'
  },
  {
    id: 'chen',
    name: '陳致遠 老師',
    subject: '高中數學 / 數A數B分科',
    title: '高中數學科召集人',
    education: '國立臺灣大學 數學研究所',
    experience: '全國奧林匹克數學金牌指導名師，擅長將複雜幾何與代數轉化為直覺思維邏輯。',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    intro: '「數學是思考的體操，掌握底層邏輯，所有素養題型都能迎刃而解。」'
  },
  {
    id: 'lin',
    name: '林雅婷 老師',
    subject: '高中/國中 英文',
    title: '英文科教學總監',
    education: '英國愛丁堡大學 英語教學碩士',
    experience: '多益滿分990、托福118高分名師，獨創「字根語境聯想法」與「大考滿分作文架構術」。',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    intro: '「英文不只是學科，更是看見世界的窗。帶領孩子自信開口、精準落筆。」'
  },
  {
    id: 'wang',
    name: '王崇光 老師',
    subject: '自然科學 (物理/化學)',
    title: '自然科金牌主理人',
    education: '國立清華大學 物理學系 / 師大科教所',
    experience: '會考自然科 5A++ 猜題命中率高達 90% 以上，生動實驗教學將抽象定律具象化。',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    intro: '「用科學探究的精神理解世界，高分只是理解自然奧秘的副產物。」'
  }
];

export const FAQS_DATA = [
  {
    q: '請問如何預約試聽或入班諮詢？',
    a: '您可以直接點擊網頁上方的「預約諮詢」填寫學生基本資料，或致電各分校專線，我們將有專業升學顧問在24小時內與您聯繫，安排適性診斷與免費試聽體驗。'
  },
  {
    q: '108課綱的學習歷程檔案，學院如何協助？',
    a: '我們提供專題探究引導、自主學習計畫指導與定期學系探索工作坊，協助高中部學員產出高品質、具個人特色的學習歷程成果。'
  },
  {
    q: '「真好學個別指導」與一般大班有何不同？',
    a: '個別指導採 1對1 或 1對4 精緻化授課，老師針對每位學生的理解速度與弱點題型客製化進度，特別適合想要超前進度或急需補強特定盲點的同學。'
  },
  {
    q: '若因學校活動或生病請假，如何進行補課？',
    a: '學院全面建置「未來教室雲端系統」，每堂課皆有高清影音隨選回看，並可預約分校導師進行一對一重點輔導確認學習成效。'
  }
];
