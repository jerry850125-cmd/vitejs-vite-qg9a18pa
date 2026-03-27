import React, { useState } from 'react';
import { 
  Search, Shield, ArrowRight, Award, RefreshCcw, Heart, Lightbulb, 
  MessageCircle, Clock, VolumeX, FileText, Monitor, Users, Activity, Edit3, MapPin,
  Star, Sparkles, Leaf, Sprout, Sun
} from 'lucide-react';

// --- 專屬插圖：隱形卡卡獸 (SVG Component) ---
const Kakashou = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M25,80 C25,40 40,20 50,20 C60,20 75,40 75,80 C70,70 60,85 50,80 C40,85 30,70 25,80 Z"
      fill="#FFEDD5" fillOpacity="0.7" stroke="#F97316" strokeWidth="4" strokeDasharray="6 6" 
    />
    <circle cx="40" cy="45" r="5" fill="#F97316" />
    <circle cx="60" cy="45" r="5" fill="#F97316" />
    <path d="M45,55 Q50,65 55,55" stroke="#F97316" strokeWidth="3" strokeLinecap="round" fill="none" />
    <path d="M50,20 Q55,5 65,10" stroke="#F97316" strokeWidth="3" strokeLinecap="round" fill="none" strokeDasharray="4 4" />
  </svg>
);

// --- 背景簡約幾何插圖 (Blob Background) ---
const BlobBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {/* 左上角幾何色塊 */}
    <svg className="absolute -top-10 -left-10 w-72 h-72 text-emerald-100 opacity-60 transform rotate-12" fill="currentColor" viewBox="0 0 200 200">
      <path d="M45.7,-76.3C58.9,-69.3,69.1,-55.3,77.5,-40.8C85.9,-26.3,92.5,-11.3,91.3,3.1C90.1,17.5,81.1,31.3,70.9,43.2C60.7,55.1,49.3,65.1,35.9,71.9C22.5,78.7,7.1,82.3,-7.4,80.5C-21.9,78.7,-35.5,71.5,-47.5,61.9C-59.5,52.3,-69.9,40.3,-76.3,26.1C-82.7,11.9,-85.1,-4.5,-80.6,-18.9C-76.1,-33.3,-64.7,-45.7,-51.7,-53.4C-38.7,-61.1,-24.1,-64.1,-8.8,-63.3C6.5,-62.5,21.8,-57.9,32.5,-51.3Z" transform="translate(100 100)" />
    </svg>
    {/* 右下角幾何色塊 */}
    <svg className="absolute -bottom-16 -right-10 w-96 h-96 text-teal-100 opacity-50 transform -rotate-12" fill="currentColor" viewBox="0 0 200 200">
      <path d="M51.8,-69.5C65.5,-59.5,73.8,-42.6,78.8,-25.1C83.8,-7.6,85.5,10.5,79.5,26.5C73.5,42.5,59.8,56.4,43.9,64.8C28,73.2,9.9,76.1,-6.6,73.1C-23.1,70.1,-38,-61.2,-50.2,-48.9C-62.4,-36.6,-71.9,-20.9,-73.2,-4.5C-74.5,11.9,-67.6,29,-56.3,42.4C-45,55.8,-29.3,65.5,-12.3,69.5C4.7,73.5,23.3,71.8,38.6,63.4Z" transform="translate(100 100)" />
    </svg>
    {/* 點綴小圖示 */}
    <Leaf className="absolute top-1/4 left-8 text-emerald-300 w-8 h-8 opacity-70 transform -rotate-45" />
    <Sprout className="absolute bottom-1/4 right-10 text-green-400 w-10 h-10 opacity-60 transform rotate-12" />
    <Sun className="absolute top-12 right-16 text-yellow-300 w-12 h-12 opacity-50 animate-[spin_10s_linear_infinite]" />
    
    {/* 點綴小圓點 */}
    <div className="absolute top-[20%] right-[25%] w-3 h-3 bg-yellow-400 rounded-full animate-bounce" style={{animationDelay: '0.5s', animationDuration: '3s'}}></div>
    <div className="absolute bottom-[15%] left-[20%] w-4 h-4 bg-emerald-400 rounded-full animate-bounce" style={{animationDuration: '4s'}}></div>
  </div>
);

// --- 第一組題庫 ---
const round1Data = [
  {
    id: 1,
    theme: '第一關：到底是誰的問題？',
    concept: '社會模式',
    icon: <Search className="w-8 h-8 text-emerald-500" />,
    scenario: '體育館的入口只有階梯，一位坐輪椅的同學停在階梯前，無法進入。',
    question: '是什麼原因讓這位同學進不去？',
    options: [
      {
        text: '因為他腳不方便，所以進不去。',
        isCorrect: false,
        feedback: '傳統的「醫療模式」看待障礙，常會把問題歸咎於個人的生理限制。\n所以，所謂「障礙」不是因為他個人的身體損傷，而是環境太單一、不夠友善造成的喔！'
      },
      {
        text: '因為建築物只有樓梯，沒有斜坡道才讓他進不去。',
        isCorrect: true,
        feedback: '完全正確！這就是 CRPD 強調的「社會模式」核心精神：\n看待障礙，不是因為個人的身心損傷，而是「環境的單一與不友善」才導致了障礙！只要加上斜坡改變環境，障礙就消失了。'
      }
    ]
  },
  {
    id: 2,
    theme: '第二關：如果是我，可以怎麼做？',
    concept: '合理調整 (Reasonable Accommodation)',
    icon: <Heart className="w-8 h-8 text-emerald-500" />,
    scenario: '班上有位容易因吵雜聲音而焦慮的同學（如自閉症光譜）。學校即將舉辦校慶運動會，現場會非常吵鬧。',
    question: '身為同學的你，可以怎麼做來幫助他？',
    options: [
      {
        text: '勸他那天請假在家休息，比較安全。',
        isCorrect: false,
        feedback: '這樣雖然看似「安全」，但卻剝奪了他「參與」和「同樂」的機會，實際上是一種排除與隔離喔。'
      },
      {
        text: '一起討論設立「安靜休息區」，並允許他戴降噪耳機參與活動。',
        isCorrect: true,
        feedback: '滿分！這在法規中叫做「合理調整」。\n我們不需要取消運動會或要他請假，平等的參與是基本權利喔~只要在環境中做出一點點彈性的改變，就能讓所有人一起參與！'
      }
    ]
  },
  {
    id: 3,
    theme: '第三關：誰被「消音」了？',
    concept: '社會模式',
    icon: <VolumeX className="w-8 h-8 text-emerald-500" />,
    scenario: '學校舉辦全校重要的週會講座，但台上只有講者單純的口頭報告。聽覺障礙的同學完全不知道台上在說什麼。',
    question: '是什麼原因造成了這位同學「無法接收資訊」的障礙？',
    options: [
      {
        text: '因為他的耳朵聽不見，所以沒辦法參與這場講座。',
        isCorrect: false,
        feedback: '傳統的「醫療模式」會把問題歸咎於個人的生理限制（耳朵聽不見）。\n但你想想，如果有手語或字幕，他還會收不到資訊嗎？所以，障礙是來自沒有提供多元選擇的單一環境喔！'
      },
      {
        text: '因為講座的內容只有語音，資訊傳遞方式太單一，沒有提供字幕或手語翻譯及其他視覺化的輔助。',
        isCorrect: true,
        feedback: '完全正確！這也是「社會模式」的觀念。\n看待障礙不是因為個人的聽力受損，而是「環境的單一（只有語音）」才導致他被排除！只要改變傳遞方法，障礙就排除了！'
      }
    ]
  },
  {
    id: 4,
    theme: '第四關：稱讚還是標籤？',
    concept: '微歧視 (Microaggressions)',
    icon: <MessageCircle className="w-8 h-8 text-emerald-500" />,
    scenario: '視障同學在圖書館用報讀軟體聽資料，有同學過去說：「你眼睛看不見，還這麼認真唸書，真是我們的榜樣！」',
    question: '這句話雖然是想稱讚，但哪裡可能讓人感到不舒服？',
    options: [
      {
        text: '這句話很溫暖啊，社會就是需要多一點這種正能量。',
        isCorrect: false,
        feedback: '雖然出發點是善意，但把身障者單純的日常活動（唸書）過度放大成「勵志故事」，可能會讓人覺得自己被特殊化了，無形中也傳達了身障者是弱者的錯誤訊息。'
      },
      {
        text: '似乎把「身障者唸書」當成一件很稀奇、特別偉大的事。',
        isCorrect: true,
        feedback: '沒錯！身心障礙學生和大家一樣，都有學習的權利與日常。\n不需要把他們當成「勵志教材」，平常心對待就是最好的尊重喔！'
      }
    ]
  },
  {
    id: 5,
    theme: '第五關：公平就是大家都一樣？',
    concept: '合理調整 (Reasonable Accommodation)',
    icon: <Clock className="w-8 h-8 text-emerald-500" />,
    scenario: '考試時，有位學習障礙（閱讀困難）的同學因為看字與解碼速度很慢，總是寫不完考卷。',
    question: '為了確保他有平等的考試機會，學校可以怎麼做？',
    options: [
      {
        text: '為了對所有人公平，考試時間必須嚴格統一，不能給他特權。',
        isCorrect: false,
        feedback: '齊頭式的平等不是真平等！公平不是每個人穿一樣的鞋，而是給每個人一雙合腳的鞋~\n如果他的困難來自生理限制，要求他跟別人有一樣的作答時間，其實是忽視了他的真實需求，這不是公平，而是歧視。'
      },
      {
        text: '提供「延長考試時間」或「語音報讀」協助，讓他展現實力。',
        isCorrect: true,
        feedback: '答對了！這就是 CRPD 強調的「合理調整」。\n齊頭式的平等不是真平等！公平不是每個人穿一樣的鞋，而是給每個人一雙合腳的鞋~\n依據他的需要提供延長考試時間或語音報讀協助，讓他展現實力才是真公平！'
      }
    ]
  }
];

// --- 第二組題庫 ---
const round2Data = [
  {
    id: 6,
    theme: '挑戰關：看不見的公告',
    concept: '社會模式',
    icon: <FileText className="w-8 h-8 text-emerald-500" />,
    scenario: '吉他社在公佈欄貼了一張精美的招生活動海報，但因為只提供單一的視覺資訊，導致部分同學無法得知活動內容。',
    question: '是什麼原因讓這位同學無法獲得資訊？',
    options: [
      {
        text: '因為他的視力有限，自然無法接收視覺化的海報資訊。',
        isCorrect: false,
        feedback: '這是把問題歸咎於個人的傳統「醫療模式」喔！\n如果在海報旁附上電子檔 QR Code，他就能用語音報讀「聽」到資訊了。所以障礙不是因為他的視力，而是環境提供資訊的方式太單一！'
      },
      {
        text: '因為吉他社只提供視覺資訊，沒有提供任何電子檔或有語音報讀連結的 QR Code。',
        isCorrect: true,
        feedback: '答對了！這就是「社會模式」的觀點。「障礙」不是因為個人的視力受損，而是「環境的單一與不友善」才導致他無法獲得資訊。多一個數位替代方案，提供電子檔、語音檔案讀給他聽，障礙就消失了！'
      }
    ]
  },
  {
    id: 7,
    theme: '挑戰關：無聲的按鈕',
    concept: '社會模式',
    icon: <Monitor className="w-8 h-8 text-emerald-500" />,
    scenario: '學校選課系統中的「加選」與「退選」只用了加號(➕)與垃圾桶(🗑️)，卻沒有在網頁後台設定「替代文字」。導致仰賴語音報讀軟體的視覺障礙同學，只能聽到系統唸出「未標記的按鈕」，而不敢按下去。',
    question: '是什麼原因造成這位同學無法順利選課？',
    options: [
      {
        text: '因為他看不見螢幕，本來就很難獨立操作複雜的選課系統。',
        isCorrect: false,
        feedback: '把問題歸因於個人，是傳統的「醫療模式」喔！\n如果網頁有加上文字標籤，報讀軟體就能唸出來。所以障礙不是因為他看不見，而是網頁環境設計得不夠友善！'
      },
      {
        text: '因為系統設計缺乏「資訊無障礙」的考量，沒有讓報讀軟體能讀取的文字標籤。',
        isCorrect: true,
        feedback: '完全精準！這正是「社會模式」的精神。\n看待障礙不是因為個人的身心損傷，而是「網頁環境的單一設計」才導致了障礙。加上替代文字，就能打破這個環境障礙！'
      }
    ]
  },
  {
    id: 8,
    theme: '挑戰關：誰來做報告？',
    concept: '微歧視 (Microaggressions)',
    icon: <Users className="w-8 h-8 text-emerald-500" />,
    scenario: '分組報告時，大家為了體貼一位行動較不方便的同學，直接對他說：「你掛名就好，剩下的我們來做！」',
    question: '這樣做是真正的「體貼」嗎？我們可以怎麼做更好？',
    options: [
      {
        text: '這樣很好，讓他可以輕鬆獲得成績，這就是同學愛。',
        isCorrect: false,
        feedback: '聽起來很溫暖，但其實這預設了他「沒有能力參與」，而且剝奪了他學習的權利。真正的平等是讓他有機會展現自己的專長。'
      },
      {
        text: '這剝奪了他參與的權利。可以主動問他：「是否需要什麼支持或調整？」',
        isCorrect: true,
        feedback: '滿分！真正的平權不是「幫他做完」，而是「和他一起完成」。\n可以問他：是否需要什麼支持或調整？每一個夥伴都是有能力的團隊成員，詢問並尊重他的需求，才是真正的友善！'
      }
    ]
  },
  {
    id: 9,
    theme: '挑戰關：一起去校外教學！',
    concept: '合理調整 (Reasonable Accommodation)',
    icon: <MapPin className="w-8 h-8 text-emerald-500" />,
    scenario: '學校即將舉辦校外教學，但目的地是一個充滿階梯的風景區，且遊覽車也沒有升降設備。這讓使用輪椅的同學無法和大家一起出遊。',
    question: '為了確保所有人都有平等的參與機會，學校可以怎麼做？',
    options: [
      {
        text: '為了多數人的行程方便，只好請這位同學那天留在學校圖書館自習。',
        isCorrect: false,
        feedback: '這樣雖然看似「安全與方便」，但卻剝奪了他「參與」和「同樂」的機會，實際上是一種排除與隔離喔！'
      },
      {
        text: '更改到具備無障礙設施的地點，並租用低底盤的無障礙遊覽車。',
        isCorrect: true,
        feedback: '答對了！這就是 CRPD 強調的「合理調整」。\n我們不需要要他留校，平等的參與是基本權利喔～只要在環境與交通上做出一點點彈性的改變，就能讓所有人一起快樂出遊！'
      }
    ]
  },
  {
    id: 10,
    theme: '挑戰關：換個方式交作業',
    concept: '合理調整 (Reasonable Accommodation)',
    icon: <Edit3 className="w-8 h-8 text-emerald-500" />,
    scenario: '有位同學因為手部肌肉張力不足，寫字非常緩慢且費力，導致他總是無法在期限內寫完手寫的心得報告。',
    question: '為了解決這個困難，學校可以怎麼做？',
    options: [
      {
        text: '為了體貼他，直接讓他免交作業，並且給他及格的分數就好。',
        isCorrect: false,
        feedback: '直接免除作業看似體貼，但其實剝奪了他「展現學習成果」的權利，也預設了他沒有能力完成，這不是真正的平權喔。'
      },
      {
        text: '允許他用電腦打字、語音輸入，或是口頭報告的方式來替代。',
        isCorrect: true,
        feedback: '答對了！這也是「合理調整」。\n公平不是每個人穿一樣的鞋，而是給每個人一雙合腳的鞋！提供替代的作答方式不是給特權，而是消除限制，讓他能真正展現實力！'
      }
    ]
  }
];

export default function App() {
  const [currentStage, setCurrentStage] = useState(-1);
  const [isRound2, setIsRound2] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0); 

  // --- 處理邏輯 ---
  const startGame = (isRetry = false) => {
    const nextIsRound2 = isRetry ? !isRound2 : false;
    setIsRound2(nextIsRound2);
    
    const poolToUse = nextIsRound2 ? round2Data : round1Data;

    // 將每一題的 options 進行隨機洗牌
    const randomizedQuestions = poolToUse.map(q => ({
      ...q,
      options: [...q.options].sort(() => Math.random() - 0.5)
    }));

    setActiveQuestions(randomizedQuestions);
    setCurrentStage(0);
    setScore(0);
    resetSelection();
  };

  const resetSelection = () => {
    setSelectedOptionIndex(null);
    setShowFeedback(false);
  };

  const handleOptionClick = (index) => {
    if (showFeedback) return; 
    setSelectedOptionIndex(index);
    setShowFeedback(true);
    
    if (activeQuestions[currentStage].options[index].isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const nextStage = () => {
    if (currentStage < activeQuestions.length - 1) {
      setCurrentStage(currentStage + 1);
      resetSelection();
    } else {
      setCurrentStage(currentStage + 1);
    }
  };

  const resetToHome = () => {
    setCurrentStage(-1);
    setScore(0);
    setIsRound2(false);
    setActiveQuestions([]); 
    resetSelection();
  };

  // --- UI 元件 ---
  
  // 1. 歡迎畫面
  if (currentStage === -1) {
    return (
      <div className="min-h-screen bg-[#F0FDF4] flex items-center justify-center p-4 font-sans text-gray-800 relative overflow-hidden">
        <BlobBackground />
        
        {/* 躲在角落的隱形卡卡獸 */}
        <div className="absolute bottom-6 right-10 opacity-60 animate-bounce z-0" style={{ animationDuration: '3s' }}>
          <Kakashou className="w-28 h-28 drop-shadow-md transform rotate-12" />
        </div>

        <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden text-center relative z-10 border-4 border-emerald-50">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-400 p-8 text-white relative overflow-hidden">
            <div className="relative w-24 h-24 mx-auto mb-3">
              <Sparkles className="absolute -top-2 -right-2 text-yellow-300 w-8 h-8 animate-pulse" />
              <Kakashou className="w-full h-full drop-shadow-md" />
            </div>
            
            <h1 className="text-3xl font-extrabold mb-3 tracking-wide drop-shadow-sm">校園除「障」大作戰</h1>
            <p className="text-emerald-50 font-bold text-sm bg-emerald-700/30 inline-flex items-center px-4 py-1.5 rounded-full shadow-inner border border-emerald-400/30">
              <Search className="w-4 h-4 mr-2" /> 抓出隱形卡卡獸
            </p>
          </div>
          
          <div className="p-8">
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              日常生活中，常常隱藏著我們沒有發現的「障礙」與「微歧視」。
              <br/><br/>
              準備好你的平權放大鏡，挑戰 <strong>5 題情境關卡</strong>。<br/>
              <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-md mt-2 inline-block">🎯 目標：全數答對獲得「除障大師」與精美小禮物！</span>
            </p>
            <button 
              onClick={() => startGame(false)}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-2xl shadow-[0_8px_20px_-6px_rgba(16,185,129,0.5)] transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2 text-xl"
            >
              開始挑戰 <ArrowRight />
            </button>
          </div>
        </div>

        {/* 設計者標示 */}
        <div className="absolute bottom-4 right-6 text-gray-400 text-xs tracking-wider z-10 pointer-events-none">
          設計者：yij
        </div>
      </div>
    );
  }

  // 2. 結語畫面
  if (currentStage === activeQuestions.length) {
    const isPerfect = score === activeQuestions.length;

    return (
      <div className="min-h-screen bg-[#F0FDF4] flex items-center justify-center p-4 font-sans text-gray-800 relative overflow-hidden">
        <BlobBackground />

        <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden text-center p-8 relative z-10 border-4 border-emerald-50">
          
          {isPerfect ? (
            <>
              <Award className="w-24 h-24 mx-auto mb-4 text-emerald-500 drop-shadow-md animate-[bounce_2s_infinite]" />
              <h2 className="text-3xl font-extrabold mb-2 text-emerald-600">太厲害了！滿分過關💯</h2>
              <p className="text-sm font-bold text-emerald-700 mb-4 bg-emerald-50 inline-block px-4 py-1.5 rounded-full">答對題數：{score} / {activeQuestions.length}</p>
              <p className="text-gray-700 mb-6 text-lg font-medium">你擁有絕佳的平權雷達，不只是除障大師，更是校園平權大使！</p>
              
              <div className="mb-8 p-5 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border-2 border-emerald-200 animate-pulse shadow-sm">
                <p className="text-xl font-extrabold text-emerald-800 leading-relaxed flex flex-col items-center justify-center">
                  <Star className="w-8 h-8 text-yellow-400 mb-1 fill-current" />
                  挑戰成功！<br/>請向關主出示此畫面<br/>兌換精美小禮物 🎁
                </p>
              </div>
            </>
          ) : (
            <>
              <RefreshCcw className="w-20 h-20 mx-auto mb-4 text-orange-400 opacity-90" />
              <h2 className="text-2xl font-extrabold mb-2 text-orange-600">差一點就能成為大師了！💪</h2>
              <p className="text-sm font-bold text-orange-700 mb-4 bg-orange-50 inline-block px-4 py-1.5 rounded-full">答對題數：{score} / {activeQuestions.length}</p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                你已經很棒了！帶走了一個全新的「看世界角度」就是最好的收穫。<br/><br/>
                <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">（偷偷告訴你：只要五關全對，就能兌換精美小禮物喔！）</span><br/><br/>
                <span className="font-bold text-orange-500 text-lg">換一組不同的題目，再挑戰一次成為除障大師吧！</span>
              </p>

              <button 
                onClick={() => startGame(true)}
                className="w-full bg-orange-400 hover:bg-orange-500 text-white font-bold py-4 px-6 rounded-2xl shadow-[0_8px_20px_-6px_rgba(251,146,60,0.5)] transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2 mb-4 text-lg"
              >
                <RefreshCcw className="w-5 h-5" /> 換題再戰！
              </button>
            </>
          )}

          {/* 核心金句區塊 */}
          <div className="bg-[#F0FDF4] p-6 rounded-2xl mb-6 relative text-left border border-emerald-100">
            <Lightbulb className="w-8 h-8 text-emerald-500 absolute -top-4 -left-4 bg-white rounded-full p-1.5 shadow-md border border-emerald-100" />
            <p className="text-xl font-extrabold text-emerald-800 leading-snug mb-2">
              「障礙不是你的錯，<br/>是環境不夠酷！」
            </p>
            <p className="text-md font-bold text-emerald-600 border-b-2 border-emerald-200 pb-2 mb-3">
              平等參與，是每個人的權利。
            </p>
            <p className="text-gray-600 text-sm leading-relaxed font-medium">
              平權不只是「不欺負」，更是創造讓大家都能一起參與的機會。謝謝你願意成為改變環境的一份子！
            </p>
          </div>
          
          <button 
            onClick={resetToHome}
            className="w-full text-gray-400 hover:text-gray-600 font-bold py-2 px-6 rounded-xl transition-all text-sm underline decoration-gray-300 underline-offset-4"
          >
            {isPerfect ? "結束，回到首頁" : "放棄挑戰，回到首頁"}
          </button>
        </div>

        {/* 設計者標示 */}
        <div className="absolute bottom-4 right-6 text-gray-400 text-xs tracking-wider z-10 pointer-events-none">
          設計者：yij
        </div>
      </div>
    );
  }

  // 3. 遊戲關卡畫面
  const currentData = activeQuestions[currentStage];

  return (
    <div className="min-h-screen bg-[#F0FDF4] flex flex-col items-center justify-center p-4 sm:p-6 font-sans text-gray-800 relative overflow-hidden">
      <BlobBackground />
      
      {/* 頂部進度條 */}
      <div className="w-full max-w-lg mb-6 flex justify-between items-center px-2 relative z-10">
        <span className="text-sm font-extrabold text-emerald-700 bg-white border border-emerald-100 px-4 py-1.5 rounded-full shadow-sm flex items-center gap-2">
          <Star className="w-4 h-4 fill-emerald-500 text-emerald-500" />
          進度：{currentStage + 1} / {activeQuestions.length}
        </span>
        <div className="flex gap-2 flex-grow ml-4">
          {activeQuestions.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-3 w-full rounded-full transition-all duration-500 ${idx <= currentStage ? 'bg-emerald-500 shadow-sm' : 'bg-emerald-100'}`}
            />
          ))}
        </div>
      </div>

      <div className="w-full max-w-lg bg-white rounded-[2rem] shadow-xl overflow-hidden flex flex-col relative z-10 border-2 border-white">
        {/* 關卡標頭 */}
        <div className="bg-emerald-50/50 p-6 border-b border-emerald-50 flex items-center gap-4">
          <div className="bg-white p-3 rounded-2xl shadow-sm border border-emerald-50">
            {currentData.icon}
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-gray-800">{currentData.theme}</h2>
            <span className="inline-block mt-1 px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
              學習概念：{currentData.concept}
            </span>
          </div>
        </div>

        {/* 情境與問題 */}
        <div className="p-6">
          <div className="mb-6">
            <p className="text-lg text-gray-700 leading-relaxed mb-4 bg-[#F8FAFC] p-5 rounded-2xl border-l-4 border-emerald-400">
              {currentData.scenario}
            </p>
            <p className="font-bold text-xl text-gray-900 px-1">
              {currentData.question}
            </p>
          </div>

          {/* 選項區 */}
          <div className="space-y-4">
            {currentData.options.map((option, index) => {
              const isSelected = selectedOptionIndex === index;
              const isFeedbackPhase = showFeedback;
              
              let buttonStyle = "border-2 border-gray-100 bg-white hover:border-emerald-300 hover:bg-emerald-50 hover:shadow-md text-gray-700";
              if (isFeedbackPhase) {
                if (isSelected) {
                  buttonStyle = option.isCorrect 
                    ? "border-2 border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm" 
                    : "border-2 border-orange-400 bg-orange-50 text-orange-900 shadow-sm";
                } else {
                  buttonStyle = "border-2 border-gray-100 bg-gray-50 text-gray-400 opacity-40 cursor-not-allowed";
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleOptionClick(index)}
                  disabled={isFeedbackPhase}
                  className={`w-full text-left p-5 rounded-2xl transition-all duration-300 font-medium text-lg ${buttonStyle}`}
                >
                  {option.text}
                </button>
              );
            })}
          </div>

          {/* 回饋區塊 */}
          {showFeedback && (
            <div className="mt-8 animate-fade-in-up">
              <div className={`p-5 rounded-2xl ${currentData.options[selectedOptionIndex].isCorrect ? 'bg-[#ECFDF5] border border-emerald-200' : 'bg-[#FFF7ED] border border-orange-200'}`}>
                <h4 className={`font-bold text-lg mb-3 flex items-center gap-2 ${currentData.options[selectedOptionIndex].isCorrect ? 'text-emerald-700' : 'text-orange-700'}`}>
                  {currentData.options[selectedOptionIndex].isCorrect ? '✨ 探究發現！' : '💡 換個角度想...'}
                </h4>
                <p className="text-gray-700 whitespace-pre-line leading-relaxed font-medium">
                  {currentData.options[selectedOptionIndex].feedback}
                </p>
              </div>
              
              <button
                onClick={nextStage}
                className="mt-6 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-2xl shadow-[0_8px_20px_-6px_rgba(16,185,129,0.5)] transform hover:-translate-y-1 transition-all flex justify-center items-center gap-2 text-lg"
              >
                {currentStage === activeQuestions.length - 1 ? '完成挑戰，查看結果！' : '前往下一關'} <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* 設計者標示 */}
      <div className="absolute bottom-4 right-6 text-gray-400 text-xs tracking-wider z-10 pointer-events-none">
        設計者：yij
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </div>
  );
}
