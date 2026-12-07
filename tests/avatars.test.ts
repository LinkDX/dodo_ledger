import { describe, it, expect } from 'vitest'
import {
  USER_AVATAR_CATEGORIES,
  USER_AVATAR_OPTIONS,
  isSvgAvatar,
  getSvgAvatarId,
  getAvatarOption,
  formatAvatarForLog
} from '../src/constants/avatars'

describe('🎨 使用者頭像設定與工具函式測試', () => {
  it('1. 所有頭像選項的 value 皆唯一不重複且都有完整欄位', () => {
    const values = USER_AVATAR_OPTIONS.map(o => o.value)
    const uniqueValues = new Set(values)
    expect(uniqueValues.size).toBe(values.length)

    const validCategoryIds = new Set(USER_AVATAR_CATEGORIES.map(c => c.id))
    for (const option of USER_AVATAR_OPTIONS) {
      expect(option.value.trim().length).toBeGreaterThan(0)
      expect(option.name.trim().length).toBeGreaterThan(0)
      expect(validCategoryIds.has(option.category)).toBe(true)
      expect(option.bgColor).toMatch(/^#/)
    }
  })

  it('2. 完整保留原有 24 個預設 Emoji 頭像', () => {
    const legacyEmojis = [
      '🐱', '🐯', '🐻', '🐼', '🐸', '🦊', '🐧', '🐰',
      '🐹', '🦝', '🦉', '🐮', '🐷', '🦁', '🐺', '🐨',
      '🍑', '🧊', '🍇', '🌸', '⭐', '🌈', '🎃', '🍀'
    ]
    const values = new Set(USER_AVATAR_OPTIONS.map(o => o.value))
    for (const emoji of legacyEmojis) {
      expect(values.has(emoji)).toBe(true)
    }
  })

  it('3. 包含鯊魚、球類與泡芙頭像選擇', () => {
    const values = new Set(USER_AVATAR_OPTIONS.map(o => o.value))

    // 鯊魚
    expect(values.has('🦈')).toBe(true)
    expect(values.has('svg:shark')).toBe(true)

    // 球類
    for (const ball of ['⚽', '🏀', '⚾', '🎾', '🏐', 'svg:ball', 'svg:yarn']) {
      expect(values.has(ball)).toBe(true)
    }

    // 泡芙
    expect(values.has('svg:puff')).toBe(true)
    expect(values.has('svg:choco-puff')).toBe(true)
  })

  it('4. 驗證 SVG 頭像辨識與系統日誌格式化工具函式', () => {
    expect(isSvgAvatar('svg:puff')).toBe(true)
    expect(isSvgAvatar('🦈')).toBe(false)
    expect(isSvgAvatar(undefined)).toBe(false)

    expect(getSvgAvatarId('svg:shark')).toBe('shark')
    expect(getSvgAvatarId('svg:')).toBeNull()
    expect(getSvgAvatarId('⚽')).toBeNull()

    expect(getAvatarOption('svg:puff')?.name).toBe('奶油泡芙')
    expect(getAvatarOption('🦈')?.name).toBe('鯊魚')

    expect(formatAvatarForLog('svg:puff')).toBe('[奶油泡芙]')
    expect(formatAvatarForLog('svg:unknown')).toBe('svg:unknown')
    expect(formatAvatarForLog('⚽')).toBe('⚽')
    expect(formatAvatarForLog(undefined)).toBe('🐱')
  })
})
