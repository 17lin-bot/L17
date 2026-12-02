import { Project, SoftwareTool, Milestone, FaqItem } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'prj-01',
    code: '#PRJ-01',
    title: '新東京 2099：全像品牌識別',
    category: '2d',
    categoryLabel: '2D 設計',
    subCategory: '實驗性品牌識別',
    year: '2024',
    description: '賽博龐克風格跨媒體品牌識別與全像海報排版實驗。融合激進版面設計與高彩度光學全像介面。',
    tools: ['Illustrator', 'Photoshop', 'Glyphs'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9xG8cqHbT4o0sda3n5DfNdKBQv9XAivwBp67OF8KYjfbvYKIijadhiub9mKXTmBiV_GwLTo_B2Udv8vy2X7uQeLn-nMpQ1LhHlo1ltuWERMWwnQvSGip4CCue3zENL6dcDQCou0hmPm_0EXrmswedE1okBJ3Vt2kSYhXshvnNPMPhaZX_U2J7cxig45bc0xsIixNoBOJz1usIPIApYAp-9abFrey6-tSPWY2JMck',
    details: '結合日文漢字與等寬字體的動態排版實驗標本，打造高張力視覺規範。'
  },
  {
    id: 'prj-02',
    code: '#PRJ-02',
    title: 'CHRONOS METALLIC：動態機械腕錶',
    category: '3d',
    categoryLabel: '3D 藝術',
    subCategory: '硬表面 3D 精密工程',
    year: '2024',
    description: '奢華機械腕錶高精細度建模、程式化金屬材質與電影級燈光渲染，微米級齒輪連動仿真模擬。',
    tools: ['Blender', 'Cinema 4D', 'Octane'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATg1afVWtN0O5ccBpJ1FH5_Ct9NufHNJVYCcnLDKOC9yozFODkSikoE1XIIBe7oVrXBkeUhd-NHgecJm0Ycx9njrNkBRv2tVsB6nOoy7JJ1zqVbNHhPh2cZqvwBh9E-Prv6HMVe8yxK2PZkI-CyrnNIvxA-OBLX1mgHbPJgh9nWxVXi01EC-M9W466jzCzB8W-Cybi7eUdStbWSVOw__6ohJ6J0qMVfEmIBRuB2fc',
    details: '虛擬高級製錶工藝，包含 3,400 組裝配零件、五級鈦金屬材質與次微米雷射雕刻細節。'
  },
  {
    id: 'prj-03',
    code: '#PRJ-03',
    title: '突觸回響：程序化流體裝置',
    category: 'digital',
    categoryLabel: '數位藝術',
    subCategory: '程序化感知系統',
    year: '2023',
    description: '模擬神經元感知與流體共鳴之生成式數位藝術裝置，利用即時著色器計算數百萬粒子波動。',
    tools: ['TouchDesigner', 'GLSL', 'Houdini'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5h__jWUM9du95e6pq3uBqMSpTGh5w7mC6TC14zkQztu_vBHGy4zaN5JrDBGzfwd7I9zvxsUaiLpOzKh3zEWAZKazHegS6QfYBdjv5G1TkY41ROvk-DCMO3YyO3ZxSZc0WMejmxvttObkaRGQTDWR6h0C9Sk_OvSrd9rJqsoixbS0SgfLtQyDbateV_kV2xN24Mn2RyxWjvGgEWK3G-TB7OaMaCFavNvAtq2QNw_U',
    details: '即時互動感知畫布，合成神經脈衝與生物發光波形動態。'
  },
  {
    id: 'prj-04',
    code: '#PRJ-04',
    title: '以太虛空：科幻世界觀建構',
    category: '3d',
    categoryLabel: '3D 藝術',
    subCategory: '空間環境概念設計',
    year: '2023',
    description: '龐大深空遺跡場景配置與次世代即時光影渲染，探索巨型結構主義與未知虛空之哲學張力。',
    tools: ['Unreal Engine 5', 'ZBrush', 'Nanite'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIx1zusZ1tvC0XYtcc3IyPAo8WdQ4VcM0j-66LrQk6uzKRY-CJWtFY6vlDCZDPBaGb7ErutCZ4e9iNJnurGttaJx8E4QSFM3ZnPCYR-AHYTir_OEMaz-RPYZAB7KjLNULL4QWIkNY9eSeuE8OgfI0zjeIOrIcRFS2HyHclarfMnMWcvEgOhVAE7QPcn7ST0g87fVpFcqb9tDFlXHTmyPbZ7ENdkZF25Taf5GwQ9rI',
    details: '運用 UE5 Lumen 與 Nanite 系統實現無限幾何細節，呈現粗獷主義科幻遺跡。'
  },
  {
    id: 'prj-05',
    code: '#PRJ-05',
    title: '動態字體節拍：音樂祭片頭序列',
    category: 'motion',
    categoryLabel: '動態設計',
    subCategory: '音訊驅動動態編排',
    year: '2024',
    description: '實驗音樂祭動態片頭設計，聲波驅動之動態字體與視覺特效，打造高幀率動態節奏編排。',
    tools: ['After Effects', 'Cinema 4D', '音訊驅動'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCC9_0ND_t6SR6HWrk4oScTPW8g-ULT71WUOl6IyzQjPYsk41clbFE60FAK0UP4KMB4yFOHpStu5DqKBuajdeQ8X8XvwMkE03fDagdt6K0cmcvN9-Q9ZYchQp_CZ0aMdzDLDSVWepZXzjsbvXETOLl2hHAlV3P5hCwAQZA1WjiAY9_u-rW2htbRzenuJU4itY-htZSqiKYyCtJlbFSwMVzO2ySKjG0wIz4GiAEn1A8',
    details: '隨音訊頻率即時反應的動態字體系統，結合色差濾鏡與雷射光效視覺。'
  },
  {
    id: 'prj-06',
    code: '#PRJ-06',
    title: '有機折射：前衛光學概念作品',
    category: '2d',
    categoryLabel: '2D & 3D 跨媒材',
    subCategory: '焦散色散與介面實驗',
    year: '2024',
    description: '有機玻璃折射美學與前衛幾何介面實驗，探索實體材質光學透鏡在數位視平線上的失真重組。',
    tools: ['Blender', 'Photoshop', 'Figma'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwCYuwGHXonOPQTWlVJ2Ktk6jy5lWqXXskyWyDSFT4f28qzTN_r4A18psWbqzBUUbD0MQozim8l2POdmSeIzx7OZwxsivkqFhZw9gygwM2lgrkF4NCnME2kPQBBj0-v1Rtt2iISGQPDK2Ur8LxHzUycnYQKkI_Kvx2dfJfsbvFmsiH0FuPsgt4u_9wO4Biquf_2mhD63SvJkOBiH-9EZ7hQg2mtODfbxUQzXOwHs0',
    details: '透過光學稜鏡折射扭曲字體造型，呈現虹彩焦散色散與壓克力質感。'
  }
];

export const SOFTWARE_TOOLS: SoftwareTool[] = [
  {
    id: 'blender',
    name: 'Blender 3D',
    badge: '主力核心',
    badgeType: 'primary',
    versionSubtitle: 'Cycles · EEVEE · 幾何節點',
    description: '硬表面建模、程序化幾何節點系統，以及即時擬真視覺化呈現。',
    tags: ['幾何節點', 'Cycles X'],
    icon: 'token'
  },
  {
    id: 'c4d',
    name: 'Cinema 4D',
    badge: '動態 3D',
    badgeType: 'secondary',
    versionSubtitle: 'MoGraph · 力場 · 煙火動力學',
    description: '廣播級動態圖像、複雜參數化複製配置，以及商業品牌動態識別。',
    tags: ['MoGraph', '力場效果'],
    icon: 'hub'
  },
  {
    id: 'octane',
    name: 'Octane / Redshift',
    badge: '光線追蹤',
    badgeType: 'primary',
    versionSubtitle: '光譜路徑 · GPU 算圖',
    description: '無偏差光譜算圖器，擅長多重反彈焦散、次表面散射與薄膜光學材質。',
    tags: ['光譜路徑', '分層遮罩'],
    icon: 'flare'
  },
  {
    id: 'ue5',
    name: 'Unreal Engine 5',
    badge: '即時運算',
    badgeType: 'secondary',
    versionSubtitle: 'Lumen · Nanite · Niagara 特效',
    description: '高精度微幾何場景、動態全域照明，以及電影級虛擬製片編排。',
    tags: ['Lumen 全域光', '電影編排'],
    icon: 'sports_esports'
  },
  {
    id: 'substance',
    name: 'Substance 3D',
    badge: '材質貼圖',
    badgeType: 'primary',
    versionSubtitle: 'PBR · 智慧遮罩 · 曲率貼圖',
    description: '高度寫實的舊化表面、邊緣磨損、自然微塵分佈與高精度置換貼圖製作。',
    tags: ['多象限 UV', '智慧材質'],
    icon: 'palette'
  },
  {
    id: 'ae',
    name: 'After Effects',
    badge: '動態 · 特效',
    badgeType: 'secondary',
    versionSubtitle: '表達式 · 合成 · 攝影機追蹤',
    description: '演算動態數學表達式、平面攝影機追蹤、色彩分級與片頭動態設計。',
    tags: ['表達式驅動', 'EXR 多通道合成'],
    icon: 'animation'
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    badge: '點陣 · 繪景',
    badgeType: 'primary',
    versionSubtitle: '數位繪景 · 32 位元色調映射',
    description: '電影級影像合成、高低頻修圖與概念關鍵幀數位繪製。',
    tags: ['高低頻修圖', '32 位元 HDR'],
    icon: 'photo_library'
  },
  {
    id: 'illustrator',
    name: 'Illustrator',
    badge: '向量繪圖',
    badgeType: 'secondary',
    versionSubtitle: '精準貝茲曲線 · 字體設計',
    description: '數學級精準向量幾何、客製化標誌標準字、圖示系統與印刷刀模完稿。',
    tags: ['幾何邏輯', 'CMYK 分色'],
    icon: 'draw'
  },
  {
    id: 'figma',
    name: 'Figma',
    badge: '系統設計',
    badgeType: 'primary',
    versionSubtitle: '設計代幣 · 響應式版面',
    description: '元件變體架構、互動原型測試與工程端設計系統規格交付。',
    tags: ['自動佈局', '設計系統'],
    icon: 'grid_view'
  },
  {
    id: 'premiere',
    name: 'Premiere Pro',
    badge: '非線性剪輯',
    badgeType: 'secondary',
    versionSubtitle: '節奏剪輯 · 套底 · 混音',
    description: '敘事影像剪輯、聲音節奏同步、EDL/XML 流程整合與 ProRes 母帶輸出。',
    tags: ['ProRes 母帶', '音畫同步'],
    icon: 'movie_edit'
  }
];

export const MILESTONES: Milestone[] = [
  {
    period: '2021 — 至今',
    isCurrent: true,
    role: '創辦人暨首席創意總監',
    company: '林毓庭 LIN / 2D & 3D 視覺藝術工作室',
    description: '主導跨領域空間識別、即時程序化動態影像，以及國際時尚品牌與科技企業之精品商業視覺專案。',
    location: '台北 / 遠端協作'
  },
  {
    period: '2018 — 2021',
    role: '首席 3D 動態與互動藝術家',
    company: 'Apex 互動實驗室',
    description: '負責程序化 3D 環境開發、生成式粒子模擬與大型沉浸式舞台投影映射視覺系統。',
    location: '上海'
  },
  {
    period: '2016 — 2018',
    role: '資深視覺設計師',
    company: 'Forma 設計事務所',
    description: '打造高質感品牌視覺識別、編輯出版刊物以及兼具當代字體美學與概念影像之雙語網站系統。',
    location: '台北'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    num: '01',
    question: '專案製作時程通常需要多久？',
    answerEn: '視專案規模而定：單張高解析度 3D 主視覺從前期情緒版構思至最終 8K 算圖交付，通常需要 1.5 至 3 週；完整的商業 CGI 動態影像（15–60 秒）或互動式 WebGL 空間網頁則需 4 至 8 週，並包含「風格定調 → 灰模動態 → 燈光材質微調 → 最終母帶輸出」四階段審核確認。',
    answerZh: ''
  },
  {
    id: 'faq-2',
    num: '02',
    question: '專案報價結構與預算規範為何？',
    answerEn: '費用採專案固定報價制，依幾何建模複雜度、光影精細度與商業授權範疇客製評估。單一概念主視覺委託門檻自 2,500 美元起；品牌整案或互動空間專案將於檢視需求簡報（Brief）後提供詳細工時與里程碑報價單。簽約時支付 50% 訂金啟動，最終母帶檔案交付時支付尾款 50%。',
    answerZh: ''
  },
  {
    id: 'faq-3',
    num: '03',
    question: '最終交付的檔案格式有哪些？',
    answerEn: '我們依據貴團隊的工程開發與影音播映需求，提供業界最高標準的完整交付檔案包：',
    answerZh: '',
    deliverables: [
      {
        category: '3D 即時與模型資產',
        items: 'GLTF, GLB, USDZ, FBX, OBJ（含 PBR 4K/8K UDIM 貼圖）',
        type: 'primary'
      },
      {
        category: '動態影像與影片',
        items: 'Apple ProRes 4444 XQ, 4K 母帶 MP4, 透明 Alpha 通道',
        type: 'secondary'
      },
      {
        category: '平面與高階靜態輸出',
        items: '32-bit OpenEXR, 16-bit TIFF, CMYK 印刷完稿檔',
        type: 'neutral'
      }
    ]
  },
  {
    id: 'faq-4',
    num: '04',
    question: '是否可在專案諮詢前簽署保密協議（NDA）？',
    answerEn: '完全沒問題。我們有超過 60% 的企業硬體與未公開前瞻 IP 專案均在嚴格的保密協議下執行。您可直接在右側表單勾選保密條款，或於提供機密資料前先透過電子郵件寄送貴公司的雙向 NDA 模板供我們簽署。',
    answerZh: ''
  }
];
