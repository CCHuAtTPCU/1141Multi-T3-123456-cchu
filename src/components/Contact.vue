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

    <!-- ===== CONTACT CONTENT ===== -->
    <section class="contact-section">
      <h1 class="title">{{ t.contactTitle }}</h1>

      <p class="intro">{{ t.intro }}</p>

      <!-- Form -->
      <div class="form-block">
        <label>{{ t.senderName }}</label>
        <input type="text" v-model="form.senderName" />

        <label>{{ t.senderEmail }}</label>
        <input type="email" v-model="form.senderEmail" />

        <label>{{ t.subject }}</label>
        <input type="text" v-model="form.subject" />

        <label>{{ t.message }}</label>
        <textarea rows="6" v-model="form.message"></textarea>

        <button class="send-btn" @click="sendEmail">{{ t.send }}</button>
      </div>
    </section>
  </div>
</template>

<script>
import emailjs from 'emailjs-com';
export default {
  props: ['currentFontSize', 'currentLang', 'isDarkMode'],
  data() {
    return {
      menuOpen: false,
      fontMenuOpen: false,

      form: {
        senderName: '',
        senderEmail: '',
        subject: '',
        message: '',
      },

      langPack: {
        zh: {
          nav: {
            home: '首頁',
            about: '關於',
            bio: '自傳',
            skill: '技能樹',
            contact: '聯繫',
          },

          contactTitle: '聯繫',
          intro: '若您有任何問題、合作邀請或洽詢，歡迎使用下列表單聯繫我。',

          senderName: '寄件人姓名',
          senderEmail: '寄件人 Email',
          subject: '主旨',
          message: '內容',
          send: '送出',
        },

        en: {
          nav: {
            home: 'Home',
            about: 'About',
            bio: 'Biography',
            skill: 'Skills',
            contact: 'Contact',
          },

          contactTitle: 'Contact Me',
          intro:
            'If you have questions, collaboration proposals, or inquiries, feel free to contact me.',

          senderName: 'Your Name',
          senderEmail: 'Your Email',
          subject: 'Subject',
          message: 'Message',
          send: 'Send',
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

    async sendEmail() {
      if (
        !this.form.senderName ||
        !this.form.senderEmail ||
        !this.form.message
      ) {
        alert('請填寫所有欄位！');
        return;
      }

      const templateParams = {
        from_name: this.form.senderName,
        from_email: this.form.senderEmail,
        subject: this.form.subject,
        message: this.form.message,
        to_email: 'cchu.tpcu@gmail.com',
      };

      try {
        const result = await emailjs.send(
          'YOUR_SERVICE_ID',
          'YOUR_TEMPLATE_ID',
          templateParams,
          'YOUR_PUBLIC_KEY'
        );

        alert('已成功寄出！');
        this.form.senderName = '';
        this.form.senderEmail = '';
        this.form.subject = '';
        this.form.message = '';
      } catch (error) {
        console.error('EmailJS Error:', error);
        alert('寄送失敗，請稍後再試');
      }
    },
  },
};
</script>

<style scoped>
/* Wrapper */
.visme-wrapper {
  min-height: 100vh;
  padding: 24px 48px;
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
.nav-menu a {
  margin: 0 12px;
  text-decoration: none;
  cursor: pointer;
}

/* Contact section */
.contact-section {
  max-width: 900px;
  margin: 0 auto;
  text-align: left;
}
.title {
  text-align: center;
  font-size: 2.3em;
  margin-top: 20px;
  font-weight: bold;
}
.intro {
  margin-top: 12px;
  line-height: 1.7;
  font-size: 1.1em;
}

/* Form */
.form-block {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

input,
textarea {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #aaa;
  font-size: 1em;
}

.visme-wrapper.dark input,
.visme-wrapper.dark textarea {
  background: #333;
  color: white;
  border: 1px solid #888;
}

label {
  font-weight: bold;
}

.send-btn {
  margin-top: 20px;
  padding: 12px 24px;
  background: #ff7a00;
  border: none;
  color: white;
  border-radius: 20px;
  cursor: pointer;
}

.send-btn:hover {
  background: #ff9733;
}
</style>
