// 🎨 使用者頭像選項與工具函式（含手繪 SVG 與豐富 Emoji）

export type AvatarCategoryId = 'illustrated' | 'animals' | 'balls' | 'sweets' | 'fun'

export interface AvatarCategory {
  id: AvatarCategoryId
  label: string
  emoji: string
}

export interface AvatarOption {
  value: string
  name: string
  category: AvatarCategoryId
  bgColor: string
  fallbackText: string
}

export const USER_AVATAR_CATEGORIES: AvatarCategory[] = [
  { id: 'illustrated', label: '手繪', emoji: '🎨' },
  { id: 'animals', label: '動物', emoji: '🐾' },
  { id: 'balls', label: '球類', emoji: '⚽' },
  { id: 'sweets', label: '甜點', emoji: '🧁' },
  { id: 'fun', label: '趣味', emoji: '🌈' }
]

export const USER_AVATAR_OPTIONS: AvatarOption[] = [
  // 🎨 手繪原創 (svg:<id>)
  { value: 'svg:puff', name: '奶油泡芙', category: 'illustrated', bgColor: '#FFECD2', fallbackText: '泡芙' },
  { value: 'svg:choco-puff', name: '巧克力泡芙', category: 'illustrated', bgColor: '#E8D5C4', fallbackText: '巧克力泡芙' },
  { value: 'svg:shark', name: '呆萌鯊魚', category: 'illustrated', bgColor: '#C1E1FF', fallbackText: '鯊魚' },
  { value: 'svg:ball', name: '彩虹球', category: 'illustrated', bgColor: '#FFF3B0', fallbackText: '彩虹球' },
  { value: 'svg:yarn', name: '毛線球', category: 'illustrated', bgColor: '#FFB4B4', fallbackText: '毛線球' },
  { value: 'svg:dodo', name: '逗逗貓', category: 'illustrated', bgColor: '#FFDAC1', fallbackText: '逗逗貓' },

  // 🐾 動物夥伴（完整保留既有 16 個 + 新增鯊魚等動物）
  { value: '🐱', name: '小貓咪', category: 'animals', bgColor: '#FFDAC1', fallbackText: '🐱' },
  { value: '🦈', name: '鯊魚', category: 'animals', bgColor: '#C1E1FF', fallbackText: '🦈' },
  { value: '🐯', name: '小老虎', category: 'animals', bgColor: '#FFD6A5', fallbackText: '🐯' },
  { value: '🐻', name: '棕熊', category: 'animals', bgColor: '#E8D5C4', fallbackText: '🐻' },
  { value: '🐼', name: '熊貓', category: 'animals', bgColor: '#EAEAEA', fallbackText: '🐼' },
  { value: '🐸', name: '青蛙', category: 'animals', bgColor: '#D6EAC0', fallbackText: '🐸' },
  { value: '🦊', name: '狐狸', category: 'animals', bgColor: '#FFCBA4', fallbackText: '🦊' },
  { value: '🐧', name: '企鵝', category: 'animals', bgColor: '#C1E1FF', fallbackText: '🐧' },
  { value: '🐰', name: '兔子', category: 'animals', bgColor: '#FFB4B4', fallbackText: '🐰' },
  { value: '🐹', name: '倉鼠', category: 'animals', bgColor: '#FFECD2', fallbackText: '🐹' },
  { value: '🦝', name: '浣熊', category: 'animals', bgColor: '#E2E8F0', fallbackText: '🦝' },
  { value: '🦉', name: '貓頭鷹', category: 'animals', bgColor: '#E8D5C4', fallbackText: '🦉' },
  { value: '🐮', name: '乳牛', category: 'animals', bgColor: '#F7EDE2', fallbackText: '🐮' },
  { value: '🐷', name: '小豬', category: 'animals', bgColor: '#FFADC7', fallbackText: '🐷' },
  { value: '🦁', name: '獅子', category: 'animals', bgColor: '#FFF3B0', fallbackText: '🦁' },
  { value: '🐺', name: '小狼', category: 'animals', bgColor: '#D4E0EE', fallbackText: '🐺' },
  { value: '🐨', name: '無尾熊', category: 'animals', bgColor: '#E2E8F0', fallbackText: '🐨' },
  { value: '🐳', name: '鯨魚', category: 'animals', bgColor: '#A9C9FF', fallbackText: '🐳' },
  { value: '🐬', name: '海豚', category: 'animals', bgColor: '#C1E1FF', fallbackText: '🐬' },
  { value: '🐙', name: '章魚', category: 'animals', bgColor: '#FFBBA8', fallbackText: '🐙' },
  { value: '🐶', name: '柴犬', category: 'animals', bgColor: '#FFDAC1', fallbackText: '🐶' },
  { value: '🐥', name: '小雞', category: 'animals', bgColor: '#FFF3B0', fallbackText: '🐥' },
  { value: '🦆', name: '鴨鴨', category: 'animals', bgColor: '#C7F2E6', fallbackText: '🦆' },
  { value: '🦄', name: '獨角獸', category: 'animals', bgColor: '#E2C6FF', fallbackText: '🦄' },
  { value: '🦦', name: '水獺', category: 'animals', bgColor: '#E8D5C4', fallbackText: '🦦' },
  { value: '🦥', name: '樹懶', category: 'animals', bgColor: '#D6EAC0', fallbackText: '🦥' },
  { value: '🦖', name: '恐龍', category: 'animals', bgColor: '#C7F2E6', fallbackText: '🦖' },
  { value: '🐝', name: '蜜蜂', category: 'animals', bgColor: '#FFF3B0', fallbackText: '🐝' },

  // ⚽ 球類運動
  { value: '⚽', name: '足球', category: 'balls', bgColor: '#C7F2E6', fallbackText: '⚽' },
  { value: '🏀', name: '籃球', category: 'balls', bgColor: '#FFCBA4', fallbackText: '🏀' },
  { value: '⚾', name: '棒球', category: 'balls', bgColor: '#FFF8EC', fallbackText: '⚾' },
  { value: '🎾', name: '網球', category: 'balls', bgColor: '#D6EAC0', fallbackText: '🎾' },
  { value: '🏐', name: '排球', category: 'balls', bgColor: '#FFF3B0', fallbackText: '🏐' },
  { value: '🎱', name: '撞球', category: 'balls', bgColor: '#D4BAFF', fallbackText: '🎱' },
  { value: '🎳', name: '保齡球', category: 'balls', bgColor: '#FFB4B4', fallbackText: '🎳' },
  { value: '🧶', name: '毛線球', category: 'balls', bgColor: '#FFADC7', fallbackText: '🧶' },
  { value: '🔮', name: '水晶球', category: 'balls', bgColor: '#E2C6FF', fallbackText: '🔮' },
  { value: '🏈', name: '橄欖球', category: 'balls', bgColor: '#E8D5C4', fallbackText: '🏈' },
  { value: '🏓', name: '桌球', category: 'balls', bgColor: '#C1E1FF', fallbackText: '🏓' },
  { value: '🏸', name: '羽球', category: 'balls', bgColor: '#C7F2E6', fallbackText: '🏸' },

  // 🧁 甜點美食（完整保留既有 3 個）
  { value: '🍑', name: '水蜜桃', category: 'sweets', bgColor: '#FFB4B4', fallbackText: '🍑' },
  { value: '🧊', name: '冰塊', category: 'sweets', bgColor: '#A9C9FF', fallbackText: '🧊' },
  { value: '🍇', name: '葡萄', category: 'sweets', bgColor: '#E2C6FF', fallbackText: '🍇' },
  { value: '🧁', name: '杯子蛋糕', category: 'sweets', bgColor: '#FFADC7', fallbackText: '🧁' },
  { value: '🍰', name: '草莓蛋糕', category: 'sweets', bgColor: '#FFB4B4', fallbackText: '🍰' },
  { value: '🍮', name: '布丁', category: 'sweets', bgColor: '#FFF3B0', fallbackText: '🍮' },
  { value: '🍩', name: '甜甜圈', category: 'sweets', bgColor: '#FFDAC1', fallbackText: '🍩' },
  { value: '🍪', name: '餅乾', category: 'sweets', bgColor: '#E8D5C4', fallbackText: '🍪' },
  { value: '🥐', name: '可頌', category: 'sweets', bgColor: '#FFD6A5', fallbackText: '🥐' },
  { value: '🧇', name: '鬆餅', category: 'sweets', bgColor: '#FFECD2', fallbackText: '🧇' },
  { value: '🍡', name: '糰子', category: 'sweets', bgColor: '#C7F2E6', fallbackText: '🍡' },
  { value: '🍦', name: '霜淇淋', category: 'sweets', bgColor: '#C1E1FF', fallbackText: '🍦' },
  { value: '🧋', name: '珍珠奶茶', category: 'sweets', bgColor: '#E8D5C4', fallbackText: '🧋' },
  { value: '🍓', name: '草莓', category: 'sweets', bgColor: '#FFB4B4', fallbackText: '🍓' },

  // 🌈 自然趣味（完整保留既有 5 個）
  { value: '🌸', name: '櫻花', category: 'fun', bgColor: '#FFADC7', fallbackText: '🌸' },
  { value: '⭐', name: '星星', category: 'fun', bgColor: '#FFF3B0', fallbackText: '⭐' },
  { value: '🌈', name: '彩虹', category: 'fun', bgColor: '#C1E1FF', fallbackText: '🌈' },
  { value: '🎃', name: '南瓜', category: 'fun', bgColor: '#FFCBA4', fallbackText: '🎃' },
  { value: '🍀', name: '幸運草', category: 'fun', bgColor: '#C7F2E6', fallbackText: '🍀' },
  { value: '🌙', name: '月亮', category: 'fun', bgColor: '#FFF3B0', fallbackText: '🌙' },
  { value: '☀️', name: '太陽', category: 'fun', bgColor: '#FFDAC1', fallbackText: '☀️' },
  { value: '🌻', name: '向日葵', category: 'fun', bgColor: '#FFF3B0', fallbackText: '🌻' },
  { value: '🎀', name: '蝴蝶結', category: 'fun', bgColor: '#FFB4B4', fallbackText: '🎀' },
  { value: '💎', name: '鑽石', category: 'fun', bgColor: '#A9C9FF', fallbackText: '💎' },
  { value: '🚀', name: '火箭', category: 'fun', bgColor: '#FFBBA8', fallbackText: '🚀' },
  { value: '🎮', name: '電玩', category: 'fun', bgColor: '#D4BAFF', fallbackText: '🎮' },
  { value: '👑', name: '皇冠', category: 'fun', bgColor: '#FFF3B0', fallbackText: '👑' }
]

const AVATAR_MAP = new Map<string, AvatarOption>(
  USER_AVATAR_OPTIONS.map(option => [option.value, option])
)

/** 判斷是否為手繪 SVG 頭像 */
export const isSvgAvatar = (avatar?: string): boolean => {
  return typeof avatar === 'string' && avatar.startsWith('svg:')
}

/** 取得手繪 SVG 頭像 ID */
export const getSvgAvatarId = (avatar?: string): string | null => {
  if (!isSvgAvatar(avatar)) return null
  return avatar!.slice(4) || null
}

/** 依 value 查找頭像中繼資料 */
export const getAvatarOption = (avatar?: string): AvatarOption | undefined => {
  if (!avatar) return undefined
  return AVATAR_MAP.get(avatar)
}

/** 格式化頭像為系統日誌／純文字可讀字串 */
export const formatAvatarForLog = (avatar?: string): string => {
  if (!avatar) return '🐱'
  if (isSvgAvatar(avatar)) {
    const option = getAvatarOption(avatar)
    return option ? `[${option.name}]` : avatar
  }
  return avatar
}
