<template>
  <div class="visme-wrapper" :class="{ dark: isDarkMode }">
    <!-- ===== HEADER ===== -->
    <!-- Header -->
    <Header
      :currentLang="currentLang"
      :isDarkMode="isDarkMode"
      @font-small="$emit('updateFontSize', 14)"
      @font-medium="$emit('updateFontSize', 16)"
      @font-large="$emit('updateFontSize', 18)"
      @toggle-lang="$emit('updateLang', currentLang === 'zh' ? 'en' : 'zh')"
      @toggle-dark="$emit('updateDarkMode', !isDarkMode)"
    />

    <!-- ===== BIO CONTENT ===== -->
    <section class="bio-section">
      <h1 class="title">{{ bio.name }}</h1>
      <p class="role">{{ bio.role }}</p>

      <!-- Photo -->
      <div class="photo-box">
        <img class="bio-photo" :src="profileImg" />
      </div>

      <!-- Paragraphs -->
      <div v-for="(p, i) in bio.paragraphs" :key="i" class="paragraph">
        {{ p }}
      </div>

      <!-- Tags -->
      <div class="tag-box">
        <span v-for="(tag, i) in bio.tags" :key="i" class="tag">
          #{{ tag }}
        </span>
      </div>

      <!-- Edit Button -->
      <button class="edit-btn" @click="goEdit">
        {{ currentLang === 'zh' ? '編輯' : 'Edit' }}
      </button>
    </section>
  </div>
</template>

<script>
import Header from '../components/Header.vue';
import { useBioStore } from '../stores/bioStore';

export default {
  components: { Header },

  props: ['currentFontSize', 'currentLang', 'isDarkMode'],

  setup() {
    const store = useBioStore();
    return { store };
  },

  data() {
    return {
      profileImg:
        'https://drive.google.com/thumbnail?id=1b5DzQQYxTFkibu0k4Wnx1QSZ0L1Dfbff',
    };
  },

  computed: {
    bio() {
      return this.currentLang === 'zh' ? this.store.bioCN : this.store.bioEN;
    },
  },

  methods: {
    goEdit() {
      this.$router.push('/editbio');
    },

    /* Emit events back to App.vue */
    /* emitFontSmall() {
      this.$emit('updateFontSize', 14);
    },
    emitFontMedium() {
      this.$emit('updateFontSize', 16);
    },
    emitFontLarge() {
      this.$emit('updateFontSize', 18);
    },*/

    emitToggleLang() {
      this.$emit('updateLang', this.currentLang === 'zh' ? 'en' : 'zh');
    },

    emitToggleDark() {
      this.$emit('updateDarkMode', !this.isDarkMode);
    },
  },
};
</script>

<style scoped>
/* WRAPPER */
.visme-wrapper {
  min-height: 100vh;
  padding-bottom: 40px;
  background: #f7f7f7;
  transition: 0.3s;
}
.visme-wrapper.dark {
  background: #1e1e1e;
  color: white;
}

/* BIO CONTENT */
.bio-section {
  max-width: 900px;
  margin: 30px auto;
  padding: 0 20px;
  text-align: center;
}

.title {
  font-size: 2.4em;
  font-weight: bold;
}

.role {
  margin-top: 6px;
  font-size: 1.3em;
  opacity: 0.8;
}

/* PHOTO */
.photo-box {
  display: flex;
  justify-content: center;
  margin: 20px 0;
}
.bio-photo {
  width: 240px;
  height: 240px;
  object-fit: cover;
  border-radius: 50%;
}

/* PARAGRAPHS */
.paragraph {
  margin-top: 20px;
  line-height: 1.8;
  font-size: 1.1em;
  text-align: left;
}

/* TAGS */
.tag-box {
  margin-top: 20px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: left;
}

.tag {
  background: #eee;
  padding: 6px 14px;
  border-radius: 20px;
}
.visme-wrapper.dark .tag {
  background: #444;
  color: white;
}

/* EDIT BUTTON */
.edit-btn {
  margin-top: 30px;
  background: #ff6a00;
  padding: 12px 24px;
  border-radius: 20px;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 1.1em;
}
.edit-btn:hover {
  background: #ff8e33;
}
</style>
