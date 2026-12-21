<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

// 定義逗逗貓的表情類型
export type CatMood = 'happy' | 'nervous' | 'scared' | 'crying' | 'sleeping'

type CatSpriteKey =
  | 'happy'
  | 'nervous'
  | 'scared'
  | 'crying'
  | 'sleeping'
  | 'tickled'
  | 'curious'
  | 'pouncing'
  | 'pounce-success'

interface Props {
  mood?: CatMood
  speech?: string
  lookAt?: { x: number; y: number } | null
  isPouncing?: boolean
  isPounceSuccess?: boolean
  isTickled?: boolean
  currentWand?: 'feather' | 'laser' | 'bell'
  isTeasing?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  mood: 'happy',
  speech: '',
  lookAt: null,
  isPouncing: false,
  isPounceSuccess: false,
  isTickled: false,
  currentWand: 'feather',
  isTeasing: false
})

const emit = defineEmits<{
  (e: 'pet'): void
}>()

const isJellyActive = ref(false)

const handlePetClick = () => {
  emit('pet')
  isJellyActive.value = true
  setTimeout(() => {
    isJellyActive.value = false
  }, 340)
}

const ALL_SPRITES: CatSpriteKey[] = [
  'happy',
  'nervous',
  'scared',
  'crying',
  'sleeping',
  'tickled',
  'curious',
  'pouncing',
  'pounce-success'
]

const spriteUrl = (key: CatSpriteKey) => `${import.meta.env.BASE_URL}cat/${key}.webp`
const yarnBallUrl = `${import.meta.env.BASE_URL}cat/yarn-ball.webp`

// 預載全套繪本立繪與毛線球，確保切換表情與互動狀態瞬間零閃爍
onMounted(() => {
  ALL_SPRITES.forEach((key) => {
    const img = new Image()
    img.src = spriteUrl(key)
  })
  const yarnImg = new Image()
  yarnImg.src = yarnBallUrl
})

// 根據互動優先度決定當前顯示的繪本立繪
const currentSpriteKey = computed<CatSpriteKey>(() => {
  if (props.isPouncing) {
    return props.isPounceSuccess ? 'pounce-success' : 'pouncing'
  }
  if (props.isTickled) {
    return 'tickled'
  }
  if (props.lookAt && props.mood !== 'sleeping') {
    return 'curious'
  }
  return props.mood
})

const currentSpriteUrl = computed(() => spriteUrl(currentSpriteKey.value))

// 是否啟用 Live2D 風格動態眼珠追蹤疊層（逗貓棒專注模式）
const showDynamicEyes = computed(() => {
  return Boolean(
    props.lookAt &&
    props.mood !== 'sleeping' &&
    !props.isPouncing &&
    !props.isTickled
  )
})

// 瞳孔偏移量（精準限制在 512x512 眼眶 clipPath 範圍內）
const pupilTransform = computed(() => {
  if (!props.lookAt) return 'translate(0, 0)'
  const px = Math.max(-1, Math.min(1, props.lookAt.x)) * 8.5
  const py = Math.max(-1, Math.min(1, props.lookAt.y)) * 8.0
  return `translate(${px.toFixed(1)}, ${py.toFixed(1)})`
})

// 貓咪本體隨逗貓棒微幅 3D 傾身追蹤樣式
const catTransformStyle = computed(() => {
  if (!props.lookAt || props.mood === 'sleeping' || props.isPouncing) return {}
  const dx = Math.max(-1, Math.min(1, props.lookAt.x))
  const dy = Math.max(-1, Math.min(1, props.lookAt.y))
  return {
    transform: `translate(${(dx * 7).toFixed(1)}px, ${(dy * 3.5).toFixed(1)}px) rotate(${(dx * 3.6).toFixed(1)}deg) rotateY(${(dx * 10).toFixed(1)}deg) rotateX(${(-dy * 6.5).toFixed(1)}deg)`
  }
})

// 根據表情與互動狀態產生可愛的提示音或貓咪擬聲詞
const catMiau = computed(() => {
  if (props.isPouncing) {
    return props.isPounceSuccess ? '喵哈！抱抱住～(=👁️ ▾ 👁️=)🐾' : '喵！看我的飛撲！(=👁️ ▾ 👁️=)🐾'
  }
  if (props.isTickled) {
    return '呼嚕嚕～好癢喵～( ᴗ̤ . ᴗ̤ )'
  }
  if (props.lookAt && props.mood !== 'sleeping') {
    if (props.currentWand === 'laser') return '喵！紅點點！(=🐾.🐾=)⚡'
    if (props.currentWand === 'bell') return '鈴鈴～好聽喵！(❀=👁️ ▾ 👁️=)🔔'
    return '喵哈！(=👁️ ▾ 👁️=)🪄'
  }
  switch (props.mood) {
    case 'happy': return '喵～(❀◕ ▾ ◕)'
    case 'nervous': return '喵嗚…(・_・;)'
    case 'scared': return '喵！∑(O_O;)'
    case 'crying': return '嗚喵(ㄒoㄒ)'
    case 'sleeping': return '呼喵～(ᴗ̤ . ᴗ̤ )'
    default: return '喵～'
  }
})
</script>

<template>
  <div class="dodo-cat-container cat-wiggle" :class="{ 'teasing-layout-active': isTeasing }">
    <!-- 1. 逗逗貓繪本立繪 + 動態互動層 (在左邊) -->
    <div
      class="cat-svg-wrapper"
      :class="{
        'cat-jelly-active': isJellyActive,
        'cat-pounce-active': isPouncing && !isPounceSuccess,
        'cat-success-active': isPouncing && isPounceSuccess,
        'cat-tickle-active': isTickled && !isPouncing
      }"
      @click="handlePetClick"
    >
      <!-- 柔和落地陰影 -->
      <div class="cat-ground-shadow"></div>

      <!-- 3D 傾身追蹤與立繪疊層容器 -->
      <div class="cat-sprite-stage" :style="catTransformStyle">
        <img
          :src="currentSpriteUrl"
          alt="逗逗貓 Dodo Cat"
          class="cat-sprite-img"
          draggable="false"
        />

        <!-- Live2D 風格動態眼珠追蹤疊層（逗貓棒專注模式精準對位） -->
        <svg
          v-if="showDynamicEyes"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          class="eye-overlay"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="dodoLeftEyeClip">
              <ellipse cx="201" cy="170" rx="21.5" ry="20.5" />
            </clipPath>
            <clipPath id="dodoRightEyeClip">
              <ellipse cx="311" cy="173" rx="21.5" ry="20.5" />
            </clipPath>
            <radialGradient id="dodoIrisGrad" cx="50%" cy="68%" r="60%">
              <stop offset="0%" stop-color="#8A654E" />
              <stop offset="55%" stop-color="#513728" />
              <stop offset="100%" stop-color="#362218" />
            </radialGradient>
          </defs>

          <!-- 溫暖眼白底 -->
          <ellipse cx="201" cy="170" rx="22" ry="21" fill="#FFFDF9" />
          <ellipse cx="311" cy="173" rx="22" ry="21" fill="#FFFDF9" />

          <!-- 左眼動態瞳孔 -->
          <g clip-path="url(#dodoLeftEyeClip)">
            <g :transform="pupilTransform">
              <circle cx="201" cy="168" r="15.5" fill="url(#dodoIrisGrad)" stroke="#3D2B1F" stroke-width="2" />
              <circle
                v-if="currentWand === 'laser'"
                cx="201"
                cy="168"
                r="16.5"
                fill="none"
                stroke="#FF5D5D"
                stroke-width="3"
                opacity="0.85"
              />
              <circle cx="201" cy="167" r="7.5" fill="#2A1B12" opacity="0.88" />
              <ellipse cx="195" cy="160" rx="4.5" ry="3.8" transform="rotate(-20 195 160)" fill="#FFFFFF" />
              <circle cx="207.5" cy="174.5" r="2" fill="#FFFFFF" opacity="0.9" />
            </g>
          </g>

          <!-- 右眼動態瞳孔 -->
          <g clip-path="url(#dodoRightEyeClip)">
            <g :transform="pupilTransform">
              <circle cx="311" cy="171" r="15.5" fill="url(#dodoIrisGrad)" stroke="#3D2B1F" stroke-width="2" />
              <circle
                v-if="currentWand === 'laser'"
                cx="311"
                cy="171"
                r="16.5"
                fill="none"
                stroke="#FF5D5D"
                stroke-width="3"
                opacity="0.85"
              />
              <circle cx="311" cy="170" r="7.5" fill="#2A1B12" opacity="0.88" />
              <ellipse cx="305" cy="163" rx="4.5" ry="3.8" transform="rotate(-20 305 163)" fill="#FFFFFF" />
              <circle cx="317.5" cy="177.5" r="2" fill="#FFFFFF" opacity="0.9" />
            </g>
          </g>

          <!-- 手繪感深可可上眼眶線 -->
          <path d="M 178 172 A 23 22 0 0 1 224 170" fill="none" stroke="#3D2B1F" stroke-width="4.2" stroke-linecap="round" />
          <path d="M 179 175 A 22 20 0 0 0 223 173" fill="none" stroke="#6E5544" stroke-width="1.8" stroke-linecap="round" opacity="0.7" />
          <path d="M 288 175 A 23 22 0 0 1 334 173" fill="none" stroke="#3D2B1F" stroke-width="4.2" stroke-linecap="round" />
          <path d="M 289 178 A 22 20 0 0 0 333 176" fill="none" stroke="#6E5544" stroke-width="1.8" stroke-linecap="round" opacity="0.7" />
        </svg>
      </div>

      <!-- 逗逗貓的小道具：繪本風毛線球 (僅在 happy 且無 lookAt 時顯示，固定在貓咪左下角) -->
      <Transition name="bubble-fade">
        <div v-if="mood === 'happy' && !lookAt && !isPouncing && !isTickled" class="yarn-ball-container">
          <img
            :src="yarnBallUrl"
            alt="毛線球"
            class="yarn-img"
            draggable="false"
          />
        </div>
      </Transition>
    </div>

    <!-- 2. 可愛手繪風對話泡泡 (Speech Bubble) (在右邊) -->
    <div
      class="speech-bubble pop-jelly"
      :class="{ 'bubble-hidden': !speech }"
    >
      <p class="speech-text">{{ speech }}</p>
      <p class="cat-signature">{{ catMiau }}</p>
    </div>
  </div>
</template>

<style scoped>
.dodo-cat-container {
  display: flex;
  flex-direction: row; /* 水平排列：貓在左，氣泡在右 */
  align-items: flex-end; /* 底部對齊 */
  justify-content: center; /* 在大卡片內整體居中 */
  gap: 20px; /* 貓咪與氣泡的水平安全間距，絕不重疊 */
  position: relative;
  width: 100%;
  height: 100%;
  padding-bottom: 24px; /* 留出底部給貓咪陰影與毛線球 */
  box-sizing: border-box;
  perspective: 600px;
}

.cat-svg-wrapper {
  width: 148px;
  height: 148px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  position: relative;
  z-index: 10;
  cursor: pointer;
  flex-shrink: 0; /* 防止貓咪被擠壓變形 */
  transform-origin: center bottom;
  animation: catBreathe 3.2s ease-in-out infinite;
  transition: transform 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.cat-svg-wrapper:hover {
  filter: drop-shadow(0 6px 10px rgba(61, 43, 31, 0.14));
}

@keyframes catBreathe {
  0%, 100% { transform: scale(1, 1) rotate(0deg); }
  50% { transform: scale(1.022, 0.978) rotate(0.6deg); }
}

.cat-jelly-active {
  animation: catJellyPop 0.34s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
}

@keyframes catJellyPop {
  0% { transform: scale(1, 1); }
  30% { transform: scale(1.16, 0.84); }
  65% { transform: scale(0.92, 1.1); }
  100% { transform: scale(1, 1); }
}

.cat-pounce-active {
  animation: catPounceJump 1.15s cubic-bezier(0.175, 0.885, 0.32, 1.275) infinite !important;
}

@keyframes catPounceJump {
  0% { transform: scale(1) translateY(0); }
  16% { transform: scale(1.1, 0.84) translateY(5px); } /* 蓄力 */
  38% { transform: scale(0.96, 1.12) translateY(-24px) rotate(-2deg); } /* 飛撲撲出 */
  58% { transform: scale(1.04, 0.96) translateY(0); } /* 落地 */
  100% { transform: scale(1) translateY(0); }
}

.cat-success-active {
  animation: catSuccessBounce 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275) infinite !important;
}

@keyframes catSuccessBounce {
  0%, 100% { transform: scale(1) translateY(0); }
  45% { transform: scale(1.04, 0.96) translateY(-8px); }
}

.cat-tickle-active {
  animation: catTickleWiggle 0.45s ease-in-out infinite !important;
}

@keyframes catTickleWiggle {
  0%, 100% { transform: rotate(-1.5deg) scale(1.02, 0.98); }
  50% { transform: rotate(1.5deg) scale(0.99, 1.02); }
}

.cat-ground-shadow {
  position: absolute;
  bottom: 2px;
  left: 50%;
  transform: translateX(-50%);
  width: 96px;
  height: 12px;
  background: radial-gradient(ellipse at center, rgba(61, 43, 31, 0.16) 0%, transparent 72%);
  border-radius: 50%;
  z-index: 0;
  pointer-events: none;
}

.cat-sprite-stage {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 1;
  transition: transform 0.14s cubic-bezier(0.22, 1, 0.36, 1);
  transform-style: preserve-3d;
  will-change: transform;
}

.cat-sprite-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  user-select: none;
  pointer-events: none;
  filter: drop-shadow(0 3px 5px rgba(61, 43, 31, 0.08));
}

.eye-overlay {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* 療癒毛線球擺放 (完美靠在貓咪左下角) */
.yarn-ball-container {
  position: absolute;
  bottom: -4px;
  left: -12px;
  width: 42px;
  height: 42px;
  z-index: 15;
  animation: ballRotate 4s ease-in-out infinite;
  pointer-events: none;
}

.yarn-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  user-select: none;
  filter: drop-shadow(0 2px 4px rgba(61, 43, 31, 0.14));
}

@keyframes ballRotate {
  0%, 100% { transform: rotate(0deg) translateY(0); }
  50% { transform: rotate(15deg) translateY(-2px); }
}

.speech-bubble {
  position: relative;
  margin-bottom: 48px;
  background-color: #FFFFFF;
  border: var(--border-width) solid var(--color-border);
  border-radius: 18px;
  padding: 10px 14px;
  flex: 1;
  max-width: 240px;
  min-width: 120px;
  max-height: 140px;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-jelly-sm);
  z-index: 35;
  word-wrap: break-word;
}

.speech-bubble.bubble-hidden {
  display: none !important;
}

.speech-text {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--color-text-dark);
  overflow-y: auto;
  flex: 1;
  padding-right: 4px;
  scrollbar-width: thin;
  scrollbar-color: var(--color-border) transparent;
}

/* Chrome / Safari 捲軸美化 */
.speech-text::-webkit-scrollbar {
  width: 4px;
}

.speech-text::-webkit-scrollbar-track {
  background: transparent;
}

.speech-text::-webkit-scrollbar-thumb {
  background-color: var(--color-border);
  border-radius: 4px;
}

.cat-signature {
  font-size: 11px;
  font-weight: 800;
  text-align: right;
  margin-top: 4px;
  color: var(--color-text-muted);
}

/* 漫畫旁白氣泡的指向箭頭 */
.speech-bubble::before,
.speech-bubble::after {
  content: '';
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  border-style: solid;
}

.speech-bubble::before {
  border-width: 8px 10px 8px 0;
  border-color: transparent var(--color-border) transparent transparent;
  left: -10px;
  z-index: 1;
}

.speech-bubble::after {
  border-width: 8px 10px 8px 0;
  border-color: transparent #FFFFFF transparent transparent;
  left: -7px;
  z-index: 2;
}

/* 當處於玩逗貓棒互動時，啟用專屬的浮動排版，貓咪自動 100% 絕對居中 */
.dodo-cat-container.teasing-layout-active {
  gap: 0;
}

/* 玩耍模式下的氣泡：變為精緻的絕對定位，精確飄浮在居中大頭右側偏上方，絕不擠壓居中的貓咪 */
.dodo-cat-container.teasing-layout-active .speech-bubble {
  position: absolute;
  left: 50%; /* 相對於容器正中心（貓咪中心） */
  bottom: 85px; /* 剛好在大頭右上方的高度 */
  margin-left: 58px; /* 向右偏移 58px，確保完全不擋到貓臉 */
  max-width: 120px; /* 縮小寬度，精美小巧 */
  min-width: 100px;
  margin-bottom: 0;
  padding: 6px 8px;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(4px);
  box-shadow: var(--shadow-jelly-sm);
  z-index: 35;
  transform-origin: left bottom; /* 從靠近貓咪的左下角展開收合 */
}

/* 縮小 teasing 氣泡中的文字 */
.dodo-cat-container.teasing-layout-active .speech-text {
  font-size: 11px;
  line-height: 1.35;
  padding-right: 2px;
}

.dodo-cat-container.teasing-layout-active .cat-signature {
  font-size: 9.5px;
  margin-top: 2px;
}

/* 微調 teasing 氣泡指向貓咪的箭頭位置 */
.dodo-cat-container.teasing-layout-active .speech-bubble::before,
.dodo-cat-container.teasing-layout-active .speech-bubble::after {
  top: 75%; /* 指向偏下方的貓咪頭部 */
}
</style>
