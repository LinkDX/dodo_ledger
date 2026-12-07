<script setup lang="ts">
import { ref, computed } from 'vue'
import { Check } from 'lucide-vue-next'
import {
  USER_AVATAR_CATEGORIES,
  USER_AVATAR_OPTIONS,
  getAvatarOption,
  type AvatarCategoryId
} from '../constants/avatars'
import UserAvatar from './UserAvatar.vue'

const props = withDefaults(defineProps<{
  modelValue: string
  maxHeight?: string
}>(), {
  maxHeight: '240px'
})

const emit = defineEmits<{
  (e: 'update:modelValue', val: string): void
  (e: 'select', val: string): void
}>()

const activeCategory = ref<'all' | AvatarCategoryId>('all')

const filteredAvatars = computed(() => {
  if (activeCategory.value === 'all') {
    return USER_AVATAR_OPTIONS
  }
  return USER_AVATAR_OPTIONS.filter(item => item.category === activeCategory.value)
})

const selectedOption = computed(() => getAvatarOption(props.modelValue))

const handlePick = (value: string) => {
  emit('update:modelValue', value)
  emit('select', value)
}
</script>

<template>
  <div class="avatar-picker">
    <!-- 分類膠囊列 -->
    <div class="category-tabs-scroll">
      <button
        type="button"
        class="cat-tab-btn btn-jelly"
        :class="{ 'is-active': activeCategory === 'all' }"
        @click="activeCategory = 'all'"
      >
        <span>✨</span>
        <span>全部</span>
      </button>
      <button
        v-for="cat in USER_AVATAR_CATEGORIES"
        :key="cat.id"
        type="button"
        class="cat-tab-btn btn-jelly"
        :class="{ 'is-active': activeCategory === cat.id }"
        @click="activeCategory = cat.id"
      >
        <span>{{ cat.emoji }}</span>
        <span>{{ cat.label }}</span>
      </button>
    </div>

    <!-- 頭像方格 -->
    <div class="avatar-grid-scroll" :style="{ maxHeight }">
      <button
        v-for="item in filteredAvatars"
        :key="item.value"
        type="button"
        class="avatar-option btn-jelly"
        :class="{ 'is-active': modelValue === item.value }"
        :style="{ backgroundColor: item.bgColor }"
        :title="item.name"
        :aria-label="item.name"
        @click="handlePick(item.value)"
      >
        <UserAvatar :avatar="item.value" size="26px" />
        <span v-if="modelValue === item.value" class="check-badge">
          <Check :size="10" :stroke-width="3.5" color="var(--color-text-dark)" />
        </span>
      </button>
    </div>

    <!-- 選中頭像預覽與名稱提示 -->
    <div class="selected-preview-row">
      <span class="preview-chip">
        <UserAvatar :avatar="modelValue || '🐱'" size="18px" />
        <span>已選頭像：{{ selectedOption?.name || modelValue || '小貓咪' }} 🐾</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.avatar-picker {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.category-tabs-scroll {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding: 2px 2px 6px 2px;
  -webkit-overflow-scrolling: touch;
}

.cat-tab-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 0 10px !important;
  font-size: 11px;
  font-weight: 800;
  color: var(--color-text-dark);
  background-color: #FFFFFF !important;
  border: 1.5px solid var(--color-border);
  border-radius: 14px !important;
  box-shadow: none !important;
}

.cat-tab-btn.is-active {
  background-color: var(--color-accent-gold) !important;
  border-width: 2px;
  box-shadow: var(--shadow-jelly-sm) !important;
}

.avatar-grid-scroll {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(46px, 1fr));
  gap: 8px;
  overflow-y: auto;
  padding: 8px;
  background-color: var(--color-bg-warm);
  border: 2px solid var(--color-border);
  border-radius: var(--border-radius-md);
  -webkit-overflow-scrolling: touch;
}

.avatar-option {
  position: relative;
  width: 100%;
  height: 46px;
  padding: 0 !important;
  border-radius: 12px !important;
  border: 2px solid var(--color-border);
  display: flex !important;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-jelly-sm);
}

.avatar-option.is-active {
  border-width: 3px;
  transform: scale(1.06);
  box-shadow: var(--shadow-jelly) !important;
}

.check-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  width: 17px;
  height: 17px;
  background-color: var(--color-income);
  border: 1.5px solid var(--color-border);
  color: var(--color-text-dark);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
  z-index: 2;
}

.selected-preview-row {
  display: flex;
  justify-content: flex-end;
}

.preview-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 800;
  color: var(--color-text-muted);
  background-color: var(--color-bg-warm);
  border: 1.5px solid var(--color-border);
  border-radius: 999px;
  padding: 3px 10px;
}
</style>
