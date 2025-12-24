import { defineStore } from 'pinia';

export const useBioStore = defineStore('bioStore', {
  state: () => ({
    bioCN: {
      name: '胡臻騏 Hu, Chen-Chi',
      role: '助理教授 · 資訊工程',
      paragraphs: [
        '我畢業於國立政治大學資訊科學博士，研究領域包含電腦圖學、大數據視覺化、虛擬實境、機器學習、人機互動與前端工程。',
        '擁有超過十年軟體專案與研究經驗，熟悉 D3.js、Node.js、C++, Python 等技術，擅長視覺化、電腦圖學與機器學習。',
      ],
      tags: ['Visual analytics', 'Machine learning', 'Data Scientist'],
    },

    bioEN: {
      name: 'Hu, Chen-Chi',
      role: 'Assistant Professor · Computer Science',
      paragraphs: [
        'PhD in Computer Science from NCCU. Research areas include computer graphics, big data visualization, VR, machine learning, HCI, and front-end development.',
        'Over 10 years of software engineering experience, skilled in D3.js, Node.js, C++, Python, visualization, and machine learning tools.',
      ],
      tags: ['Visual analytics', 'Machine learning', 'Data Scientist'],
    },
  }),

  actions: {
    updateBioCN(data) {
      this.bioCN = { ...this.bioCN, ...data };
    },
    updateBioEN(data) {
      this.bioEN = { ...this.bioEN, ...data };
    },

    /** Paragraph 或 Tag 的排序同步更新 */
    reorderParagraphs(newOrder) {
      this.bioCN.paragraphs = newOrder.cn;
      this.bioEN.paragraphs = newOrder.en;
    },

    reorderTags(newOrder) {
      this.bioCN.tags = newOrder.cn;
      this.bioEN.tags = newOrder.en;
    },
  },
});
