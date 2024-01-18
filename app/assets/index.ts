import { Lotties } from './lotties'
export * from './lotties'

export const getEmojiSource = (lottieId: number, required = false) => {
  return Lotties[`Emoji${lottieId}`] || (required ? Lotties.Emoji20 : null)
}
