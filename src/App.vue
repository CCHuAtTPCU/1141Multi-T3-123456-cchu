<template>
  <div id="app">
    <router-view
      :currentFontSize="currentFontSize"
      :currentLang="currentLang"
      :isDarkMode="isDarkMode"
      @updateFontSize="currentFontSize = $event"
      @updateLang="currentLang = $event"
      @updateDarkMode="isDarkMode = $event"
    />
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      currentFontSize: 16,
      currentLang: 'zh',
      isDarkMode: false,
    };
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
