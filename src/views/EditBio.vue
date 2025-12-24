<template>
  <div class="edit-wrapper" :class="{ dark: isDarkMode }">
    <!-- HEADER -->
    <Header
      :currentLang="currentLang"
      :isDarkMode="isDarkMode"
      @font-small="emitFontSmall"
      @font-medium="emitFontMedium"
      @font-large="emitFontLarge"
      @toggle-lang="emitToggleLang"
      @toggle-dark="emitToggleDark"
    />

    <h1 class="title">編輯自傳 / Edit Biography</h1>

    <!-- ===== NAME / ROLE ===== -->
    <div class="title2">
      <div class="title-box">姓名<br />Name</div>
    </div>

    <div class="grid-2">
      <div><input v-model="bioCN.name" /></div>
      <div><input v-model="bioEN.name" /></div>
    </div>

    <div class="title2">
      <div class="title-box">職稱<br />Role</div>
    </div>

    <div class="grid-2">
      <div><input v-model="bioCN.role" /></div>
      <div><input v-model="bioEN.role" /></div>
    </div>

    <!-- ===== PARAGRAPHS ===== -->
    <h2 class="sub">段落 / Paragraphs</h2>

    <div class="grid-2">
      <!-- CN PARAGRAPHS -->
      <ul ref="cnList" class="list">
        <li
          v-for="(p, i) in bioCN.paragraphs"
          :key="'cn-' + i"
          class="item"
          :data-id="i"
        >
          <textarea v-model="bioCN.paragraphs[i]"></textarea>
          <button class="del" @click="deleteParagraph(i)">✕</button>
        </li>
      </ul>

      <!-- EN PARAGRAPHS -->
      <ul ref="enList" class="list">
        <li
          v-for="(p, i) in bioEN.paragraphs"
          :key="'en-' + i"
          class="item"
          :data-id="i"
        >
          <textarea v-model="bioEN.paragraphs[i]"></textarea>
          <button class="del mirror"></button>
        </li>
      </ul>
    </div>

    <button class="add-btn" @click="addParagraph">＋ 新增段落</button>

    <!-- ===== TAGS ===== -->
    <h2 class="sub">標籤 / Tags</h2>

    <div class="grid-2">
      <!-- CN TAGS -->
      <ul ref="tagCNList" class="list">
        <li
          v-for="(t, i) in bioCN.tags"
          :key="'tagcn-' + i"
          class="item"
          :data-id="i"
        >
          <input v-model="bioCN.tags[i]" />
          <button class="del" @click="deleteTag(i)">✕</button>
        </li>
      </ul>

      <!-- EN TAGS -->
      <ul ref="tagENList" class="list">
        <li
          v-for="(t, i) in bioEN.tags"
          :key="'tagen-' + i"
          class="item"
          :data-id="i"
        >
          <input v-model="bioEN.tags[i]" />
          <button class="del mirror"></button>
        </li>
      </ul>
    </div>

    <button class="add-btn" @click="addTag">＋ 新增標籤</button>

    <!-- ===== BUTTONS ===== -->
    <div class="btn-row">
      <button class="cancel" @click="$router.push('/bio')">
        取消 / Cancel
      </button>
      <button class="save" @click="saveChanges">儲存 / Save</button>
    </div>
  </div>
</template>

<script>
import Header from '../components/Header.vue';
import Sortable from 'sortablejs';
import { useBioStore } from '../stores/bioStore';

export default {
  components: { Header },

  props: ['currentLang', 'isDarkMode'],

  setup() {
    const store = useBioStore();
    return { store };
  },

  data() {
    return {
      // 深拷貝避免直接修改 store
      bioCN: JSON.parse(JSON.stringify(this.store.bioCN)),
      bioEN: JSON.parse(JSON.stringify(this.store.bioEN)),
    };
  },

  mounted() {
    /* --------- Paragraph CN/EN Sync Sort --------- */
    this.cnSortable = Sortable.create(this.$refs.cnList, {
      group: 'paragraphs',
      animation: 150,
      onEnd: () => this.syncParagraphs(),
    });

    this.enSortable = Sortable.create(this.$refs.enList, {
      group: 'paragraphs',
      animation: 150,
      onEnd: () => this.syncParagraphs(),
    });

    /* --------- Tag sync --------- */
    this.tagCNSortable = Sortable.create(this.$refs.tagCNList, {
      group: 'tags',
      animation: 150,
      onEnd: () => this.syncTags(),
    });

    this.tagENSortable = Sortable.create(this.$refs.tagENList, {
      group: 'tags',
      animation: 150,
      onEnd: () => this.syncTags(),
    });
  },

  methods: {
    /* Paragraph reorder sync */
    syncParagraphs() {
      const order = [...this.$refs.cnList.children].map((li) =>
        parseInt(li.dataset.id)
      );

      this.bioCN.paragraphs = order.map((i) => this.bioCN.paragraphs[i]);
      this.bioEN.paragraphs = order.map((i) => this.bioEN.paragraphs[i]);
    },

    /* Tags reorder sync */
    syncTags() {
      const order = [...this.$refs.tagCNList.children].map((li) =>
        parseInt(li.dataset.id)
      );

      this.bioCN.tags = order.map((i) => this.bioCN.tags[i]);
      this.bioEN.tags = order.map((i) => this.bioEN.tags[i]);
    },

    addParagraph() {
      this.bioCN.paragraphs.push('');
      this.bioEN.paragraphs.push('');
    },

    deleteParagraph(i) {
      this.bioCN.paragraphs.splice(i, 1);
      this.bioEN.paragraphs.splice(i, 1);
    },

    addTag() {
      this.bioCN.tags.push('');
      this.bioEN.tags.push('');
    },

    deleteTag(i) {
      this.bioCN.tags.splice(i, 1);
      this.bioEN.tags.splice(i, 1);
    },

    saveChanges() {
      this.store.updateBioCN(this.bioCN);
      this.store.updateBioEN(this.bioEN);
      this.$router.push('/bio');
    },

    /* Header emits */
    emitFontSmall() {
      this.$emit('updateFontSize', 14);
    },
    emitFontMedium() {
      this.$emit('updateFontSize', 16);
    },
    emitFontLarge() {
      this.$emit('updateFontSize', 18);
    },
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
/* ----------- WRAPPER ----------- */
.edit-wrapper {
  max-width: 1200px;
  margin: 20px auto;
  padding: 16px;
}

.edit-wrapper.dark {
  background: #1a1a1a;
  color: white;
}

/* ----------- TITLE ----------- */
.title {
  text-align: center;
  margin: 20px 0;
  font-size: 1.8em;
  font-weight: bold;
}
.title2 {
  text-align: center;
  margin: 20px 0;
  font-size: 1.2em;
  font-weight: bold;
}

/* ----------- 2-COLUMN GRID (手機版也保持兩欄) ----------- */
.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr !important;
  gap: 20px;
  margin-bottom: 20px;
}

/* ----------- INPUT / TEXTAREA ----------- */
input,
textarea {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 1em;
  background: white;
}

textarea {
  min-height: 90px;
  resize: vertical;
}

.edit-wrapper.dark input,
.edit-wrapper.dark textarea {
  background: #333;
  color: white;
  border: 1px solid #555;
}

/* ----------- LIST BLOCK ----------- */
.list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.item {
  background: #f0f0f0;
  padding: 14px;
  margin-bottom: 12px;
  border-radius: 10px;
  position: relative;
}

.edit-wrapper.dark .item {
  background: #333;
}

/* ----------- DELETE BUTTON ----------- */
.del {
  position: absolute;
  top: 12px;
  right: 12px;
  background: transparent;
  color: #d9534f;
  font-size: 20px;
  border: none;
  cursor: pointer;
  font-weight: bold;
}

/* ----------- ADD BUTTON ----------- */
.add-btn {
  width: 100%;
  padding: 14px;
  background: #ff6a00;
  color: white;
  border-radius: 8px;
  border: none;
  font-size: 1em;
  font-weight: bold;
  margin-bottom: 25px;
}

/* ----------- SAVE / CANCEL ----------- */
.btn-row {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
}

.cancel,
.save {
  padding: 12px 28px;
  font-size: 1.1em;
  border-radius: 8px;
  color: white;
  border: none;
  cursor: pointer;
}

.cancel {
  background: gray;
}
.save {
  background: #ff6a00;
}

/* ----------- MOBILE (只調按鈕，不動雙欄) ----------- */
@media (max-width: 768px) {
  .btn-row {
    flex-direction: column;
    gap: 12px;
  }
}
</style>
