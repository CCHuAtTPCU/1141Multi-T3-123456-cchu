<template>
  <div
    class="visme-wrapper"
    :class="{ dark: isDarkMode }"
    :style="{ fontSize: currentFontSize + 'px' }"
  >
    <!-- ⭐ 改成共用 Header 元件 ⭐ -->
    <HeaderBar
      :currentFontSize="currentFontSize"
      :currentLang="currentLang"
      :isDarkMode="isDarkMode"
      @updateFontSize="currentFontSize = $event"
      @updateLang="currentLang = $event"
      @updateDarkMode="isDarkMode = $event"
    />

    <!-- ===== HERO SECTION ===== -->
    <section class="hero">
      <!-- Text Part -->
      <div class="hero-text">
        <p class="hello">{{ t.hello }}</p>
        <h1 class="name">{{ t.name }}</h1>
        <h3 class="title">
          <span class="highlight">{{ t.title }}</span>
        </h3>

        <p class="description">{{ t.description }}</p>

        <!-- 手機圖片 -->
        <div class="mobile-image-container mobile-only">
          <div class="image-wrapper">
            <img :src="profileImg" class="mobile-image" />

            <div class="skill-group mobile-only">
              <span class="skill-item item1 mobile-skill">{{ t.skill1 }}</span>
              <span class="skill-item item2 mobile-skill">{{ t.skill2 }}</span>
              <span class="skill-item item3 mobile-skill">{{ t.skill3 }}</span>
            </div>
          </div>
        </div>

        <div class="actions">
          <button class="about-btn" @click="goAbout">
            {{ t.aboutMe }}
          </button>
        </div>
      </div>

      <!-- Desktop Image -->
      <div class="hero-image desktop-only">
        <img :src="profileImg" />

        <div class="skill-group desktop-only">
          <span class="skill-item item1">{{ t.skill1 }}</span>
          <span class="skill-item item2">{{ t.skill2 }}</span>
          <span class="skill-item item3">{{ t.skill3 }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import HeaderBar from '../components/Header.vue';

export default {
  name: 'VisMe',

  components: { HeaderBar },

  data() {
    return {
      /* ⭐ 這三個狀態父 -> 子同步 */
      currentFontSize: 16,
      currentLang: 'zh',
      isDarkMode: false,

      profileImg:
        'https://drive.google.com/thumbnail?id=1b5DzQQYxTFkibu0k4Wnx1QSZ0L1Dfbff',

      langPack: {
        zh: {
          hello: '你好，我是',
          name: '胡臻騏',
          title: '台北城市科技大學資工系教授',
          description:
            '我熱愛資訊科技、藝術鑑賞與旅遊，透過探索世界獲得更多靈感。我致力於資訊工程教育，希望帶給學生新的視野與學習體驗。',
          aboutMe: '更多關於我',
          skill1: '電腦圖學',
          skill2: '資訊視覺化',
          skill3: '人機互動',
        },

        en: {
          hello: "Hello, I'm",
          name: 'Dr. Hu, Chen-Chi',
          title: 'Professor of Computer Science at TPCU',
          description:
            'I specialize in computer science, visualization, and digital learning. I enjoy exploring the world and helping students grow in new directions.',
          aboutMe: 'About Me',
          skill1: 'Computer Graphics',
          skill2: 'Information Visualization',
          skill3: 'Human-Computer Interaction',
        },
      },
    };
  },

  computed: {
    t() {
      return this.langPack[this.currentLang];
    },
  },

  methods: {
    goAbout() {
      this.$router.push('/about');
    },
  },
};
</script>

<style scoped>
/* ========== (以下 CSS 完全沿用你的，不改動) ========== */

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.visme-wrapper {
  min-height: 100vh;
  padding: 24px 64px;
  background: #f7f7f7;
  transition: 0.3s;
}
.visme-wrapper.dark {
  background: #1e1e1e;
  color: white;
}

/* Desktop / Mobile */
.desktop-only {
  display: block;
}
.mobile-only {
  display: none;
}

/* HERO */
.hero {
  margin-top: 60px;
  display: flex;
  justify-content: space-between;
  gap: 40px;
}

.hero-text {
  max-width: 520px;
}

.name {
  font-size: 3.5em;
  margin: 20px 0;
}

.highlight {
  color: #1abc9c;
  font-weight: bold;
}

.description {
  margin-top: 10px;
  line-height: 1.8;
}

/* Button */
.about-btn {
  margin-top: 20px;
  padding: 12px 24px;
  border-radius: 30px;
  background: #ff6a00;
  color: white;
  border: none;
  font-size: 1.1em;
  cursor: pointer;
}
.about-btn:hover {
  background: #ff8d33;
}

/* Image */
.hero-image img {
  width: 360px;
  border-radius: 50%;
}

/* Skills */
.skill-group {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 20px;
}

.skill-item {
  padding: 8px 14px;
  border-radius: 20px;
  font-weight: bold;
  white-space: nowrap;
  transition: 0.25s;
}

/* Light RGB text */
.visme-wrapper:not(.dark) .item1 {
  color: red;
  background: #f2e6ff;
}
.visme-wrapper:not(.dark) .item2 {
  color: rgb(0, 180, 0);
  background: #f2e6ff;
}
.visme-wrapper:not(.dark) .item3 {
  color: blue;
  background: #f2e6ff;
}

/* Dark RGB background */
.visme-wrapper.dark .item1 {
  background: red;
  color: white;
}
.visme-wrapper.dark .item2 {
  background: rgb(0, 180, 0);
  color: white;
}
.visme-wrapper.dark .item3 {
  background: blue;
  color: white;
}

/* Mobile */
@media (max-width: 768px) {
  .desktop-only {
    display: none;
  }
  .mobile-only {
    display: block;
  }

  .hero {
    flex-direction: column;
    text-align: center;
  }

  .image-wrapper {
    width: 250px;
    margin: 0 auto;
  }

  .mobile-image {
    width: 250px;
    border-radius: 50%;
  }

  .mobile-skill {
    transform: scale(0.8);
  }
}
</style>
