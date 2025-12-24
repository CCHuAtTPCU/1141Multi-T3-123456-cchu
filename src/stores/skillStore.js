import { defineStore } from 'pinia';

export const useSkillStore = defineStore('skillStore', {
  state: () => ({
    skillCN: {
      intro:
        '以下列出我於學術研究、軟體開發以及教學領域中擅長的主要能力，涵蓋研究方法、開發工具與跨領域專案整合。',
      items: [
        {
          title: '電腦圖學',
          desc: '熟悉 3D 建模、渲染流程、動畫、程序化建模，具備多年教學與專案經驗。',
        },
        {
          title: '資訊視覺化',
          desc: '擅長資訊視覺化方法、視覺分析流程，熟練使用 D3.js, Three.js 等工具。',
        },
        {
          title: '虛擬實境',
          desc: '擁有 Unity C# VR 專案經驗，具備 3D 互動設計、VR 教育系統開發能力。',
        },
        {
          title: '機器學習',
          desc: '熟悉資料前處理、分類、回歸、強化學習等方法，能進行模型建構與評估。',
        },
        {
          title: '人機互動',
          desc: '了解互動設計、使用者體驗分析、介面設計與眼動研究方法。',
        },
        {
          title: '前端程式設計',
          desc: '熟悉 Vue、HTML5、CSS3、JavaScript，能建構 RWD 網站與互動式資料系統。',
        },
      ],
    },

    skillEN: {
      intro:
        'Here is an overview of my professional abilities across research, software development, and interdisciplinary teaching work.',
      items: [
        {
          title: 'Computer Graphics',
          desc: 'Experienced in modeling, rendering, animation, and procedural modeling.',
        },
        {
          title: 'Information Visualization',
          desc: 'Skilled in visualization design, visual analytics, and tools such as D3.js and Three.js.',
        },
        {
          title: 'Virtual Reality',
          desc: 'Experienced with Unity C#, VR interaction, and developing VR educational applications.',
        },
        {
          title: 'Machine Learning',
          desc: 'Familiar with preprocessing, classification, regression, and reinforcement learning techniques.',
        },
        {
          title: 'Human–Computer Interaction',
          desc: 'Knowledgeable in interaction design, UX, UI, and user behavior analysis including eye-tracking studies.',
        },
        {
          title: 'Front-end Development',
          desc: 'Skilled in Vue, JavaScript, HTML5, CSS3, and responsive web development.',
        },
      ],
    },
  }),

  actions: {
    updateSkillCN(data) {
      this.skillCN = data;
    },
    updateSkillEN(data) {
      this.skillEN = data;
    },
  },
});
