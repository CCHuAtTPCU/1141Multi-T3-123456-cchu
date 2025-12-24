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

    <h1 class="title">編輯技能樹 / Edit Skills</h1>

    <!-- ===== SKILL INTRO ===== -->
    <div class="title2">
      <div class="title-box">技能樹敘述<br />Skill Intro</div>
    </div>

    <div class="grid-2">
      <div>
        <textarea v-model="skillCN.intro"></textarea>
      </div>

      <div>
        <textarea v-model="skillEN.intro"></textarea>
      </div>
    </div>

    <!-- ===== SKILL ITEMS ===== -->
    <h2 class="sub">技能項目 / Skill Items</h2>

    <div class="grid-2">
      <!-- CN LIST -->
      <ul ref="cnList" class="list">
        <li
          v-for="(item, i) in skillCN.items"
          :key="'cn-' + i"
          class="item"
          :data-id="i"
        >
          <div class="drag-handle">☰</div>

          <input v-model="item.title" placeholder="技能名稱 (中文)" />
          <textarea
            v-model="item.desc"
            placeholder="技能敘述 (中文)"
          ></textarea>

          <button class="del" @click="deleteSkill(i)">✕</button>
        </li>
      </ul>

      <!-- EN LIST -->
      <ul ref="enList" class="list">
        <li
          v-for="(item, i) in skillEN.items"
          :key="'en-' + i"
          class="item"
          :data-id="i"
        >
          <div class="drag-handle mirror">☰</div>

          <input v-model="item.title" placeholder="Skill Title (EN)" />
          <textarea
            v-model="item.desc"
            placeholder="Skill Description (EN)"
          ></textarea>
        </li>
      </ul>
    </div>

    <button class="add-btn" @click="addSkill">＋ 新增技能項目</button>

    <!-- ===== BUTTONS ===== -->
    <div class="btn-row">
      <button class="cancel" @click="$router.push('/skills')">
        取消 / Cancel
      </button>
      <button class="save" @click="saveChanges">儲存 / Save</button>
    </div>
  </div>
</template>

<script>
import Header from '../components/Header.vue';
import Sortable from 'sortablejs';
import { useSkillStore } from '../stores/skillStore';

export default {
  components: { Header },

  props: ['currentLang', 'isDarkMode'],

  setup() {
    const store = useSkillStore();
    return { store };
  },

  data() {
    return {
      // 深拷貝（避免未保存時直接覆蓋 store）
      skillCN: JSON.parse(JSON.stringify(this.store.skillCN)),
      skillEN: JSON.parse(JSON.stringify(this.store.skillEN)),
    };
  },

  mounted() {
    // 中文技能（可拖曳）
    this.cnSortable = Sortable.create(this.$refs.cnList, {
      animation: 150,
      group: "skills",
      handle: ".drag-handle:not(.mirror)",   // ★ 只允許中文拖曳
      onEnd: (evt) => this.handleSyncMove(evt, "cn"),
    });
  
    // 英文技能（不能拖曳）
    this.enSortable = Sortable.create(this.$refs.enList, {
      animation: 150,
      group: {
        name: "skills",
        pull: false,
        put: false,
      },
      sort: false, // ★ 禁止排序
    });
  },
  

  methods: {
    /* ---------- 排序同步 ---------- */
    /*syncSkills() {
      const newOrder = [...this.$refs.cnList.children].map((li) =>
        parseInt(li.dataset.id)
      );

      this.skillCN.items = newOrder.map((i) => this.skillCN.items[i]);
      this.skillEN.items = newOrder.map((i) => this.skillEN.items[i]);
    },*/
    handleSyncMove(evt, lang) {
      const { oldIndex, newIndex } = evt;

      if (lang === 'cn') {
        // 中文移動
        const movedCN = this.skillCN.items.splice(oldIndex, 1)[0];
        this.skillCN.items.splice(newIndex, 0, movedCN);

        // 英文同步
        const movedEN = this.skillEN.items.splice(oldIndex, 1)[0];
        this.skillEN.items.splice(newIndex, 0, movedEN);
      }

      if (lang === 'en') {
        // 英文移動
        const movedEN = this.skillEN.items.splice(oldIndex, 1)[0];
        this.skillEN.items.splice(newIndex, 0, movedEN);

        // 中文同步
        const movedCN = this.skillCN.items.splice(oldIndex, 1)[0];
        this.skillCN.items.splice(newIndex, 0, movedCN);
      }
    },
    /* ---------- 新增技能項目 ---------- */
    addSkill() {
      this.skillCN.items.push({ title: '', desc: '' });
      this.skillEN.items.push({ title: '', desc: '' });
    },

    /* ---------- 刪除技能項目 ---------- */
    deleteSkill(i) {
      this.skillCN.items.splice(i, 1);
      this.skillEN.items.splice(i, 1);
    },

    /* ---------- 儲存回 store ---------- */
    saveChanges() {
      this.store.updateSkillCN(this.skillCN);
      this.store.updateSkillEN(this.skillEN);
      this.$router.push('/skills');
    },

    /* ---------- Header Emits ---------- */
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
/* WRAPPER */
.edit-wrapper {
  max-width: 1200px;
  margin: 20px auto;
  padding: 16px;
}
.edit-wrapper.dark {
  background: #1a1a1a;
  color: white;
}

/* TITLES */
.title {
  text-align: center;
  margin: 20px 0;
  font-size: 1.8em;
  font-weight: bold;
}
.title2 {
  text-align: center;
  margin: 16px 0;
  font-size: 1.2em;
  font-weight: bold;
}

/* 2 COLUMN GRID */
.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  align-items: start;
  margin-bottom: 20px;
}

/* INPUTS */
input,
textarea {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  background: white;
  font-size: 1em;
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

/* LIST */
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

/* DRAG HANDLE */
.drag-handle {
  cursor: grab;
  font-size: 20px;
  margin-bottom: 6px;
  color: #777;
}
.drag-handle:active {
  cursor: grabbing;
}
.mirror {
  pointer-events: none;  /* ❗ 不可被點擊 */
  user-select: none;     /* 避免被當成可拖曳文字 */
  opacity: 0;
}

/* DELETE BUTTON */
.del {
  position: absolute;
  top: 12px;
  right: 12px;
  background: transparent;
  color: #d9534f;
  border: none;
  font-size: 20px;
  cursor: pointer;
}
.del:hover {
  color: #ff4444;
}

/* ADD BUTTON */
.add-btn {
  width: 100%;
  padding: 14px;
  background: #ff6a00;
  color: white;
  border-radius: 8px;
  border: none;
  margin-bottom: 25px;
  cursor: pointer;
  font-size: 1em;
}
.add-btn:hover {
  background: #ff842a;
}

/* SAVE / CANCEL */
.btn-row {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
}
.cancel,
.save {
  padding: 12px 28px;
  font-size: 1.1em;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 8px;
}
.cancel {
  background: gray;
}
.save {
  background: #ff6a00;
}
.cancel:hover {
  background: #777;
}
.save:hover {
  background: #ff842a;
}

/* MOBILE — 維持雙欄！不縮成單欄 */
@media (max-width: 768px) {
  .grid-2 {
    grid-template-columns: 1fr 1fr; /* ★ 不縮成單欄 */
  }
}
</style>
