<template>
  <div
    class="visme-wrapper"
    :class="{ dark: isDarkMode }"
    :style="{ fontSize: currentFontSize + 'px' }"
  >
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

    <section class="ability-section">
      <h1 class="title">
        {{ currentLang === 'zh' ? '技能樹 Skills' : 'Skills Overview' }}
      </h1>

      <p class="intro">{{ intro }}</p>

      <div class="ability-block">
        <div v-for="(item, i) in items" :key="i" class="ability-item">
          <h2>{{ item.title }}</h2>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <button class="edit-btn" @click="$router.push('/editskill')">
        {{ currentLang === 'zh' ? '修改內容' : 'Edit' }}
      </button>
    </section>
  </div>
</template>

<script>
import { useSkillStore } from '../stores/skillStore';
import Header from '../components/Header.vue';

export default {
  components: { Header },
  props: ['currentFontSize', 'currentLang', 'isDarkMode'],

  setup() {
    const store = useSkillStore();
    return { store };
  },

  computed: {
    intro() {
      return this.currentLang === 'zh'
        ? this.store.skillCN.intro
        : this.store.skillEN.intro;
    },
    items() {
      return this.currentLang === 'zh'
        ? this.store.skillCN.items
        : this.store.skillEN.items;
    },
  },
};
</script>

<style scoped>
.visme-wrapper {
  min-height: 100vh;
  background: #f7f7f7;
}
.visme-wrapper.dark {
  background: #1e1e1e;
  color: white;
}

.ability-section {
  max-width: 900px;
  margin: auto;
}
.title {
  font-size: 2.2em;
  margin-top: 20px;
}

.intro {
  margin-top: 12px;
  line-height: 1.6;
  text-align: left; /* 左對齊 */
}

.ability-block {
  margin-top: 28px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  text-align: left; /* 左對齊 */
}

/* 手機版仍維持一欄 */
@media (max-width: 768px) {
  .ability-block {
    grid-template-columns: 1fr;
  }
}

.edit-btn {
  margin-top: 35px;
  padding: 12px 26px;
  background: #ff7a00;
  color: white;
  border-radius: 24px;
  border: none;
}
</style>
