import { CustomImageSource } from '@components'
import { getImage } from './images-pokerbaazi'
import { config } from '@config'

export { getOFCDeckCardImage, getPokerDeckCardImage, getPokerDeckCardFanImage, AllCards, CARD_ASPECT_RATIO } from './images-poker-cards'
export type { DeckType, CardType, CardFanType } from './images-poker-cards'
export { AllDecks } from './images-poker-cards'
export { EmojiPreset, getEmojiImage } from './images-emojis'
export type { EmojiImageType } from './images-emojis'
export { getAvatarIcon, getAvatarImage } from './images-avatars'
export { getImage, AllImages, TIMER_BG_ASPECT_RATIO, TOURNEY_MESSAGE_ICON_BG_ASPECT_RATIO } from './images-pokerbaazi'
export { getDefaultImage, AllDefaultImages } from './images-default'
export type { ImageType } from './images-pokerbaazi'
export { getOFCFantasyCountImage, OFC_FANTASY_CHAR_RATIO, OFCFantasyLetters } from './images-ofc'
export type { OFCFantasyLettersType } from './images-ofc'

export const STATIC_IMAGE_CONFIG_BASE_URL = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets`

export { remoteImageMap } from './images-pokerbaazi'

export const getLbRankImage = (lbRank: number): CustomImageSource | null => {
  lbRank = Number(lbRank)
  switch (lbRank) {
    case 1:
      return getImage('lb_rank_1')
    case 2:
      return getImage('lb_rank_2')
    case 3:
      return getImage('lb_rank_3')
    default:
      return null
  }
}
