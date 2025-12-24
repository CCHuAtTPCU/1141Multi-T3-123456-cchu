<template>
  <header class="header-bar" :class="{ dark: isDarkMode }">
    <!-- LOGO -->
    <div class="logo" @click="$router.push('/')">Vis<span>Me</span></div>

    <!-- DESKTOP NAV -->
    <nav class="nav-menu desktop-only">
      <router-link to="/" class="nav-link">{{ t.nav.home }}</router-link>
      <router-link to="/about" class="nav-link">{{ t.nav.about }}</router-link>
      <router-link to="/bio" class="nav-link">{{ t.nav.bio }}</router-link>
      <router-link to="/skills" class="nav-link">{{ t.nav.skill }}</router-link>
      <router-link to="/contact" class="nav-link">{{
        t.nav.contact
      }}</router-link>
    </nav>

    <!-- DESKTOP CONTROLS -->
    <div class="controls desktop-only">
      <button @click="$emit('font-small')" class="ctrl-btn">
        {{ currentLang === 'zh' ? '小' : 'S' }}
      </button>
      <button @click="$emit('font-medium')" class="ctrl-btn">
        {{ currentLang === 'zh' ? '中' : 'M' }}
      </button>
      <button @click="$emit('font-large')" class="ctrl-btn">
        {{ currentLang === 'zh' ? '大' : 'L' }}
      </button>

      <button class="ctrl-btn" @click="$emit('toggle-lang')">
        {{ currentLang === 'zh' ? 'EN' : '中' }}
      </button>

      <button class="ctrl-btn" @click="$emit('toggle-dark')">
        {{ isDarkMode ? '☀️' : '🌙' }}
      </button>
    </div>

    <!-- MOBILE ICON GROUP -->
    <div class="mobile-icons mobile-only">
      <!-- MENU BUTTON -->
      <div class="dropdown-wrapper">
        <button class="icon-btn" @click="toggleMenu">☰</button>

        <div v-if="menuOpen" class="dropdown">
          <button class="nav-btn" @click="goto('/')">{{ t.nav.home }}</button>
          <button class="nav-btn" @click="goto('/about')">
            {{ t.nav.about }}
          </button>
          <button class="nav-btn" @click="goto('/bio')">{{ t.nav.bio }}</button>
          <button class="nav-btn" @click="goto('/skills')">
            {{ t.nav.skill }}
          </button>
          <button class="nav-btn" @click="goto('/contact')">
            {{ t.nav.contact }}
          </button>
        </div>
      </div>

      <!-- FONT BUTTON -->
      <div class="dropdown-wrapper">
        <button class="icon-btn" @click="toggleFont">📏</button>

        <div v-if="fontOpen" class="dropdown">
          <button class="nav-btn" @click="emitFontSmall">
            {{ currentLang === 'zh' ? '小' : 'S' }}
          </button>
          <button class="nav-btn" @click="emitFontMedium">
            {{ currentLang === 'zh' ? '中' : 'M' }}
          </button>
          <button class="nav-btn" @click="emitFontLarge">
            {{ currentLang === 'zh' ? '大' : 'L' }}
          </button>
        </div>
      </div>

      <!-- LANG -->
      <button class="icon-btn" @click="$emit('toggle-lang')">
        {{ currentLang === 'zh' ? 'EN' : '中' }}
      </button>

      <!-- DARK MODE -->
      <button class="icon-btn" @click="$emit('toggle-dark')">
        {{ isDarkMode ? '☀️' : '🌙' }}
      </button>
    </div>
  </header>
</template>

<script>
export default {
  props: ['currentLang', 'isDarkMode'],

  data() {
    return {
      menuOpen: false,
      fontOpen: false,
    };
  },

  computed: {
    t() {
      return {
        nav: {
          home: this.currentLang === 'zh' ? '首頁' : 'Home',
          about: this.currentLang === 'zh' ? '關於' : 'About',
          bio: this.currentLang === 'zh' ? '自傳' : 'Bio',
          skill: this.currentLang === 'zh' ? '技能樹' : 'Skills',
          contact: this.currentLang === 'zh' ? '聯繫' : 'Contact',
        },
      };
    },
  },

  methods: {
    goto(path) {
      this.$router.push(path);
      this.menuOpen = false;
    },

    toggleMenu() {
      this.menuOpen = !this.menuOpen;
      if (this.menuOpen) this.fontOpen = false;
    },

    toggleFont() {
      this.fontOpen = !this.fontOpen;
      if (this.fontOpen) this.menuOpen = false;
    },

    emitFontSmall() {
      this.$emit('font-small');
      this.fontOpen = false;
    },
    emitFontMedium() {
      this.$emit('font-medium');
      this.fontOpen = false;
    },
    emitFontLarge() {
      this.$emit('font-large');
      this.fontOpen = false;
    },
  },
};
</script>

<style scoped>
/* ---------- DESKTOP ---------- */
.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 40px;
}

.logo {
  font-size: 22px;
  cursor: pointer;
  font-weight: bold;
}
.logo span {
  color: #ff6a00;
}

.nav-menu .nav-link {
  margin: 0 12px;
  text-decoration: none;
  color: inherit;
}

.controls .ctrl-btn {
  margin-left: 10px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  background: white;
  cursor: pointer;
}

/* DARK MODE */
.header-bar.dark .ctrl-btn {
  background: #333;
  color: white;
  border-color: #777;
}

/* ---------- MOBILE ONLY ---------- */
@media (max-width: 768px) {
  .desktop-only {
    display: none !important;
  }

  .mobile-only {
    display: flex !important;
    align-items: center;
    gap: 10px;
  }

  .icon-btn {
    background: white;
    border: 1px solid #bbb;
    border-radius: 12px;
    padding: 8px 14px;
    font-size: 20px;
    cursor: pointer;
  }

  .dropdown-wrapper {
    position: relative;
  }

  .dropdown {
    position: absolute;
    top: 50px;
    left: 0;
    width: 180px;
    padding: 14px;
    border: 1px solid #ccc;
    border-radius: 14px;
    background: white;

    display: flex;
    flex-direction: column;
    gap: 10px;

    z-index: 1000;
  }

  .nav-btn {
    width: 100%;
    padding: 12px 0;
    border-radius: 10px;
    border: 1px solid #bbb;
    background: #f3f3f3;
    text-align: center;
  }

  .nav-btn:hover {
    background: #e5e5e5;
  }
}
</style>
