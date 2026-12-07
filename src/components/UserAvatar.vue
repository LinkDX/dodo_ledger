<script setup lang="ts">
import { computed } from 'vue'
import { isSvgAvatar, getSvgAvatarId, getAvatarOption } from '../constants/avatars'

const props = withDefaults(defineProps<{
  avatar?: string
  size?: string
}>(), {
  avatar: '🐱',
  size: '1em'
})

const svgId = computed(() => getSvgAvatarId(props.avatar))
const isSvg = computed(() => isSvgAvatar(props.avatar) && !!svgId.value)
const avatarTitle = computed(() => getAvatarOption(props.avatar)?.name || props.avatar || '🐱')
</script>

<template>
  <svg
    v-if="isSvg"
    viewBox="0 0 64 64"
    class="user-avatar-svg"
    :style="{ '--avatar-size': size }"
    role="img"
    :aria-label="avatarTitle"
  >
    <!-- 1. 奶油泡芙 -->
    <g v-if="svgId === 'puff'" stroke="#3D2B1F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <!-- 泡芙底座 -->
      <path d="M 10 38 C 10 51 20 55 32 55 C 44 55 54 51 54 38 Z" fill="#F2BE7E" />
      <!-- 香草奶油夾心 -->
      <path d="M 8 36 C 12 31 18 39 24 35 C 29 31 35 39 41 35 C 47 31 52 39 56 36 C 56 42 50 45 45 42 C 40 46 34 41 29 44 C 24 46 18 41 13 43 C 10 43 8 40 8 36 Z" fill="#FFFDF7" />
      <!-- 泡芙酥皮頂蓋 -->
      <path d="M 11 33 C 10 19 20 11 32 11 C 44 11 54 19 53 33 C 47 36 42 30 36 34 C 30 37 25 31 19 34 C 15 36 12 35 11 33 Z" fill="#F5C98E" />
      <!-- 糖粉與膨鬆紋 -->
      <path d="M 22 18 Q 27 15 33 17" fill="none" stroke="#FFFDF7" stroke-width="2.5" />
      <circle cx="40" cy="18" r="1.6" fill="#FFFDF7" stroke="none" />
      <circle cx="20" cy="24" r="1.3" fill="#FFFDF7" stroke="none" />
      <!-- 可愛臉蛋 -->
      <circle cx="24" cy="45" r="2.2" fill="#3D2B1F" stroke="none" />
      <circle cx="40" cy="45" r="2.2" fill="#3D2B1F" stroke="none" />
      <ellipse cx="18.5" cy="47.5" rx="3" ry="1.8" fill="#F9C4C4" stroke="none" />
      <ellipse cx="45.5" cy="47.5" rx="3" ry="1.8" fill="#F9C4C4" stroke="none" />
      <path d="M 29 46.5 Q 32 50 35 46.5" fill="none" stroke-width="2.4" />
    </g>

    <!-- 2. 巧克力泡芙 -->
    <g v-else-if="svgId === 'choco-puff'" stroke="#3D2B1F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <!-- 泡芙底座 -->
      <path d="M 10 38 C 10 51 20 55 32 55 C 44 55 54 51 54 38 Z" fill="#E6AD6B" />
      <!-- 香草奶油夾心 -->
      <path d="M 8 36 C 12 31 18 39 24 35 C 29 31 35 39 41 35 C 47 31 52 39 56 36 C 56 42 50 45 45 42 C 40 46 34 41 29 44 C 24 46 18 41 13 43 C 10 43 8 40 8 36 Z" fill="#FFFDF7" />
      <!-- 酥皮頂蓋 -->
      <path d="M 11 33 C 10 19 20 11 32 11 C 44 11 54 19 53 33 C 47 36 42 30 36 34 C 30 37 25 31 19 34 C 15 36 12 35 11 33 Z" fill="#F2BE7E" />
      <!-- 融化巧克力淋醬 -->
      <path d="M 13 24 C 15 15 23 11 32 11 C 41 11 49 15 51 24 C 48 27 46 23 43 26 C 40 29 37 22 33 26 C 29 29 25 22 21 26 C 17 28 15 24 13 24 Z" fill="#7A503E" />
      <!-- 奶油糖珠裝飾 -->
      <circle cx="24" cy="17" r="1.8" fill="#FFF3B0" stroke="none" />
      <circle cx="34" cy="16" r="1.8" fill="#FFB4B4" stroke="none" />
      <circle cx="42" cy="19" r="1.6" fill="#FFF3B0" stroke="none" />
      <!-- 可愛臉蛋 -->
      <circle cx="24" cy="45" r="2.2" fill="#3D2B1F" stroke="none" />
      <circle cx="40" cy="45" r="2.2" fill="#3D2B1F" stroke="none" />
      <ellipse cx="18.5" cy="47.5" rx="3" ry="1.8" fill="#F9C4C4" stroke="none" />
      <ellipse cx="45.5" cy="47.5" rx="3" ry="1.8" fill="#F9C4C4" stroke="none" />
      <path d="M 29 46.5 Q 32 50 35 46.5" fill="none" stroke-width="2.4" />
    </g>

    <!-- 3. 呆萌鯊魚 -->
    <g v-else-if="svgId === 'shark'" stroke="#3D2B1F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <!-- 上背鰭 -->
      <path d="M 27 18 C 28 9 36 7 40 11 C 38 15 39 18 39 20 Z" fill="#8ECAE6" />
      <!-- 左右側鰭 -->
      <path d="M 12 37 C 5 39 5 47 13 46 Z" fill="#8ECAE6" />
      <path d="M 52 37 C 59 39 59 47 51 46 Z" fill="#8ECAE6" />
      <!-- 圓滾滾鯊魚頭身 -->
      <path d="M 11 36 C 11 22 20 16 32 16 C 44 16 53 22 53 36 C 53 48 44 54 32 54 C 20 54 11 48 11 36 Z" fill="#8ECAE6" />
      <!-- 奶白肚皮與下巴 -->
      <path d="M 15 41 C 18 50 24 54 32 54 C 40 54 46 50 49 41 C 43 38 21 38 15 41 Z" fill="#FFFDF7" />
      <!-- 微笑大嘴與可愛小尖牙 -->
      <path d="M 21 41 Q 32 49 43 41 Z" fill="#F48B94" />
      <path d="M 25 42 L 27.5 45 L 30 42.5" fill="#FFFDF7" stroke-width="2" />
      <path d="M 34 42.5 L 36.5 45 L 39 42" fill="#FFFDF7" stroke-width="2" />
      <!-- 眼睛與腮紅 -->
      <circle cx="22" cy="31" r="2.6" fill="#3D2B1F" stroke="none" />
      <circle cx="42" cy="31" r="2.6" fill="#3D2B1F" stroke="none" />
      <circle cx="21" cy="30" r="0.9" fill="#FFFFFF" stroke="none" />
      <circle cx="41" cy="30" r="0.9" fill="#FFFFFF" stroke="none" />
      <ellipse cx="17" cy="35.5" rx="3" ry="1.8" fill="#F9C4C4" stroke="none" />
      <ellipse cx="47" cy="35.5" rx="3" ry="1.8" fill="#F9C4C4" stroke="none" />
    </g>

    <!-- 4. 彩虹球 -->
    <g v-else-if="svgId === 'ball'" stroke="#3D2B1F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <!-- 底色球體 -->
      <circle cx="32" cy="32" r="22" fill="#FFF3B0" />
      <!-- 上弧塊：蜜桃粉 -->
      <path d="M 15 18 A 22 22 0 0 1 49 18 Q 32 28 15 18 Z" fill="#FFB4B4" />
      <!-- 左下弧塊：天藍 -->
      <path d="M 10 32 A 22 22 0 0 0 32 54 Q 26 36 10 32 Z" fill="#A9C9FF" />
      <!-- 右下弧塊：薄荷綠 -->
      <path d="M 54 32 A 22 22 0 0 1 32 54 Q 38 36 54 32 Z" fill="#B5EAD7" />
      <!-- 球體弧線分隔 -->
      <path d="M 15 18 Q 32 28 49 18" fill="none" />
      <path d="M 32 28 Q 25 40 32 54" fill="none" />
      <path d="M 32 28 Q 39 40 32 54" fill="none" />
      <!-- 中心圓扣與高光 -->
      <circle cx="32" cy="27" r="4.5" fill="#FFFDF7" />
      <path d="M 17 24 Q 20 18 26 15" fill="none" stroke="#FFFFFF" stroke-width="2.4" />
      <!-- 外圈描邊補齊 -->
      <circle cx="32" cy="32" r="22" fill="none" />
    </g>

    <!-- 5. 毛線球 -->
    <g v-else-if="svgId === 'yarn'" stroke="#3D2B1F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <!-- 伸出的捲捲毛線尾巴 -->
      <path d="M 48 44 C 55 46 58 53 52 55 C 47 57 45 51 51 50" fill="none" />
      <!-- 圓滾滾毛線球本體 -->
      <circle cx="30" cy="31" r="21" fill="#FFB4B4" />
      <!-- 交錯毛線紋路 -->
      <path d="M 13 21 Q 28 17 44 26" fill="none" stroke-width="2.4" />
      <path d="M 10 30 Q 29 25 49 34" fill="none" stroke-width="2.4" />
      <path d="M 13 40 Q 28 36 44 43" fill="none" stroke-width="2.4" />
      <path d="M 22 12 Q 16 29 24 49" fill="none" stroke-width="2.4" />
      <path d="M 34 11 Q 27 29 36 50" fill="none" stroke-width="2.4" />
      <path d="M 43 16 Q 40 30 44 44" fill="none" stroke-width="2.4" />
      <!-- 外圈輪廓 -->
      <circle cx="30" cy="31" r="21" fill="none" />
    </g>

    <!-- 6. 逗逗貓（對齊 DodoCat.vue 品牌色） -->
    <g v-else-if="svgId === 'dodo'" stroke="#3D2B1F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <!-- 左右耳朵 -->
      <path d="M 15 29 L 13 11 L 27 19 Z" fill="#FDF6EE" />
      <path d="M 49 29 L 51 11 L 37 19 Z" fill="#FDF6EE" />
      <!-- 內耳 -->
      <path d="M 17 25 L 16 15 L 24 20 Z" fill="#F9C4C4" stroke="none" />
      <path d="M 47 25 L 48 15 L 40 20 Z" fill="#F9C4C4" stroke="none" />
      <!-- 貓臉本體 -->
      <ellipse cx="32" cy="36" rx="21" ry="18" fill="#FDF6EE" />
      <!-- 領圈點綴 -->
      <path d="M 21 51 Q 32 56 43 51" fill="none" stroke="#C3B1E1" stroke-width="4" />
      <!-- 眼睛與腮紅 -->
      <circle cx="24" cy="34" r="2.5" fill="#3D2B1F" stroke="none" />
      <circle cx="40" cy="34" r="2.5" fill="#3D2B1F" stroke="none" />
      <ellipse cx="18" cy="39" rx="3.2" ry="1.9" fill="#F9C4C4" stroke="none" />
      <ellipse cx="46" cy="39" rx="3.2" ry="1.9" fill="#F9C4C4" stroke="none" />
      <!-- 固定帶描邊粉桃倒三角鼻 -->
      <path d="M 29.5 37 L 34.5 37 L 32 40 Z" fill="#F9C4C4" stroke-width="2" />
      <!-- 貓咪嘴 -->
      <path d="M 27 42.5 Q 29.5 45 32 42 Q 34.5 45 37 42.5" fill="none" stroke-width="2.2" />
    </g>

    <!-- 未知手繪 ID 安全回退 -->
    <g v-else>
      <circle cx="32" cy="32" r="22" fill="#FFDAC1" stroke="#3D2B1F" stroke-width="3" />
      <text x="32" y="38" text-anchor="middle" font-size="22" font-weight="800" fill="#3D2B1F">?</text>
    </g>
  </svg>

  <span v-else class="user-avatar-emoji" :style="{ fontSize: size !== '1em' ? size : undefined }">
    {{ avatar || '🐱' }}
  </span>
</template>

<style scoped>
.user-avatar-svg {
  display: inline-block;
  width: var(--avatar-size, 1em);
  height: var(--avatar-size, 1em);
  vertical-align: -0.15em;
  flex-shrink: 0;
}

.user-avatar-emoji {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  flex-shrink: 0;
}
</style>
