<template>
  <div
    class="visme-wrapper"
    :class="{ dark: isDarkMode }"
    :style="{ fontSize: currentFontSize + 'px' }"
  >
    <!-- ===== HEADER ===== -->
    <header class="nav-bar">
      <div class="logo" @click="$router.push('/')">Vis<span>Me</span></div>

      <!-- Desktop Nav -->
      <nav class="nav-menu desktop-only">
        <router-link to="/">{{ t.nav.home }}</router-link>
        <router-link to="/about">{{ t.nav.about }}</router-link>
        <router-link to="/bio">{{ t.nav.bio }}</router-link>
        <router-link to="/skills">{{ t.nav.skill }}</router-link>
        <router-link to="/contact">{{ t.nav.contact }}</router-link>
      </nav>

      <!-- Desktop Tools -->
      <div class="controls desktop-only">
        <button @click="setFontSize('small')">{{ fontSmall }}</button>
        <button @click="setFontSize('medium')">{{ fontMedium }}</button>
        <button @click="setFontSize('large')">{{ fontLarge }}</button>

        <button class="lang-btn" @click="toggleLang">
          {{ currentLang === 'zh' ? 'EN' : '中' }}
        </button>

        <button class="dark-btn" @click="toggleDark">
          {{ isDarkMode ? '☀️' : '🌙' }}
        </button>
      </div>

      <!-- Mobile Tools -->
      <div class="mobile-icons mobile-only">
        <button class="hamburger" @click="menuOpen = !menuOpen">☰</button>
        <button class="hamburger" @click="fontMenuOpen = !fontMenuOpen">
          📏
        </button>

        <button class="lang-btn" @click="toggleLang">
          {{ currentLang === 'zh' ? 'EN' : '中' }}
        </button>

        <button class="dark-btn" @click="toggleDark">
          {{ isDarkMode ? '☀️' : '🌙' }}
        </button>
      </div>
    </header>

    <!-- Mobile Menu -->
    <div v-if="menuOpen" class="mobile-menu mobile-only">
      <router-link to="/">{{ t.nav.home }}</router-link>
      <router-link to="/about">{{ t.nav.about }}</router-link>
      <router-link to="/bio">{{ t.nav.bio }}</router-link>
      <router-link to="/skills">{{ t.nav.skill }}</router-link>
      <router-link to="/contact">{{ t.nav.contact }}</router-link>
    </div>

    <!-- Mobile Font Menu -->
    <div v-if="fontMenuOpen" class="mobile-font-menu mobile-only">
      <button @click="setFontSize('small')">{{ fontSmall }}</button>
      <button @click="setFontSize('medium')">{{ fontMedium }}</button>
      <button @click="setFontSize('large')">{{ fontLarge }}</button>
    </div>

    <!-- ===== ABOUT CONTENT ===== -->
    <section class="about-section">
      <h1 class="title">{{ t.aboutTitle }}</h1>

      <!-- Photo -->
      <div class="about-photo-wrapper">
        <img :src="profileImg" class="about-photo" />
      </div>

      <!-- ===== Name ===== -->
      <h2 class="name">{{ t.name }} ( {{ t.position }} )</h2>

      <!-- ===== Info Block ===== -->
      <div class="info-block">
        <p>
          <strong>{{ t.office }}:</strong> {{ t.officeD }}
        </p>
        <p>
          <strong>{{ t.phone }}:</strong> {{ t.phoneD }}
        </p>
        <p>
          <strong>{{ t.education }}:</strong> {{ t.education }}
        </p>
      </div>

      <!-- ===== Expertise ===== -->
      <h2 class="subtitle">{{ t.expertiseTitle }}</h2>
      <ul class="expertise-list">
        <li v-for="item in t.expertise" :key="item">{{ item }}</li>
      </ul>

      <!-- ===== Brief ===== -->
      <h2 class="subtitle">{{ t.briefTitle }}</h2>
      <p class="about-text" v-html="t.brief"></p>

      <button class="edit-btn">{{ t.edit }}</button>
    </section>
  </div>
</template>

<script>
export default {
  props: ['currentFontSize', 'currentLang', 'isDarkMode'],
  data() {
    return {
      menuOpen: false,
      fontMenuOpen: false,

      profileImg:
        'https://drive.google.com/thumbnail?id=1b5DzQQYxTFkibu0k4Wnx1QSZ0L1Dfbff',

      langPack: {
        zh: {
          nav: {
            home: '首頁',
            about: '關於',
            bio: '自傳',
            skill: '技能樹',
            contact: '聯繫',
          },
          aboutTitle: '關於我',
          name: '胡臻騏',

          position: '助理教授',
          office: '研究室',
          officeD: '大成館303',
          phone: '分機',
          phoneD: '28927154#8412',
          education: '最高學歷',
          educationD: '國立政治大學資訊科學博士',

          expertiseTitle: '專長領域',
          expertise: [
            '電腦圖學',
            '大數據視覺化',
            '虛擬實境',
            '機器學習',
            '人機互動',
            '前端網頁程式設計',
            '資料庫系統',
          ],

          briefTitle: '簡介',

          /* ⭐ 已翻成繁體中文 ⭐ */
          brief: `
        我是胡臻騏，畢業於國立政治大學資訊科學研究所博士班。
        我的主要研究領域包含電腦圖學、資訊視覺化、機器學習、
        多媒體與數位製造技術。<br><br>

        我擁有超過十年的軟體專案與研究經驗，熟悉 D3.js、Node.js、
        C++、Python 等技術，也具備資訊視覺化、電腦圖學、版本控制、
        網頁技術與機器學習工具的實作能力。<br><br>

        研究方向包含：<br>
        ‧ 社群網路視覺分析<br>
        ‧ 強化學習視覺分析<br><br>

        我擅長團隊合作與溝通，樂於接受挑戰，並持續在專業領域追求突破與創新。<br><br>

        #視覺分析 #機器學習 #資料科學 #電腦圖學 #數位製造 #社群網路
      `,

          edit: '修改',
        },

        en: {
          nav: {
            home: 'Home',
            about: 'About',
            bio: 'Biography',
            skill: 'Skills',
            contact: 'Contact',
          },
          aboutTitle: 'About Me',
          name: 'Hu, Chen-Chi',
          position: 'Assistant Professor',
          office: 'Office',
          officeD: 'Dacheng Building 303',
          phone: 'Phone',
          phoneD: '+886-28927154#8412',
          education: 'Education',
          educationD: 'PhD in Computer Science, NCCU',

          expertiseTitle: 'Expertise',
          expertise: [
            'Computer Graphics',
            'Big Data Visualization',
            'Virtual Reality',
            'Machine Learning',
            'Human–Computer Interaction',
            'Frontend Web Development',
            'Database Systems',
          ],

          briefTitle: 'Profile',
          brief: `
          I am Dr. Hu, Chen-Chi, holding a PhD in Computer Science from National Chengchi University.
          My fields include computer graphics, information visualization, machine learning,
          multimedia, and digital fabrication.<br><br>

          I have 10 years of research and software development experience, skilled in D3.js, Node.js,
          C++, Python, visualization, graphics, version control, web technologies, and ML tools.<br><br>

          Research Topics:<br>
          • Visual analytics of social networks<br>
          • Visual analytics of reinforcement learning<br><br>

          I enjoy building efficient teams, taking challenges, and pursuing innovation.<br><br>

          #VisualAnalytics #MachineLearning #DataScientist #ComputerGraphics #Fabrication #SocialNetwork
        `,

          edit: 'Edit',
        },
      },
    };
  },

  computed: {
    t() {
      return this.langPack[this.currentLang];
    },

    fontSmall() {
      return this.currentLang === 'zh' ? '小' : 'S';
    },
    fontMedium() {
      return this.currentLang === 'zh' ? '中' : 'M';
    },
    fontLarge() {
      return this.currentLang === 'zh' ? '大' : 'L';
    },
  },

  methods: {
    /* ⭐ 把事件 emit 回父層 */
    setFontSize(size) {
      const newSize = size === 'small' ? 14 : size === 'medium' ? 16 : 18;
      this.$emit('updateFontSize', newSize);
    },

    toggleLang() {
      const newLang = this.currentLang === 'zh' ? 'en' : 'zh';
      this.$emit('updateLang', newLang);
    },

    toggleDark() {
      this.$emit('updateDarkMode', !this.isDarkMode);
    },
  },
};
</script>

<style scoped>
.visme-wrapper {
  padding: 24px 48px;
  min-height: 100vh;
  background: #f7f7f7;
}
.visme-wrapper.dark {
  background: #1e1e1e;
  color: white;
}

/* Header */
.nav-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* ===== ABOUT SECTION ===== */
.about-section {
  margin-top: 50px;
  text-align: left; /* ⭐ 除了姓名之外全部靠左 */
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
}

.title {
  text-align: center;
  font-size: 2.2em;
  font-weight: bold;
}

.name {
  text-align: center; /* ⭐ 姓名維持置中 */
  font-size: 1.8em;
  font-weight: bold;
  margin-top: 18px;
}

.about-photo-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
.about-photo {
  width: 260px;
  border-radius: 50%;
}

.info-block {
  margin-top: 20px;
  line-height: 1.8;
}

.subtitle {
  margin-top: 30px;
  font-weight: bold;
  font-size: 1.4em;
}

.about-text {
  margin-top: 20px;
  line-height: 1.8;
}

.edit-btn {
  margin-top: 40px;
  padding: 12px 26px;
  background: #ff8800;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}
</style>
