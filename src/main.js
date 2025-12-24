import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';

const app = createApp(App);

// ⭐ 初始化 Pinia
const pinia = createPinia();
app.use(pinia);

// 啟用 router
app.use(router);

// 掛載
app.mount('#app');
