import { getImage } from './images-pokerbaazi'

export { DeckType, CardType, CardFanType, getOFCDeckCardImage, getPokerDeckCardImage, getPokerDeckCardFanImage, AllCards } from './images-poker-cards'
export { EmojiImageType, EmojiPreset, getEmojiImage } from './images-emojis'
export { AvatarImageType, getAvatarIcon, getAvatarImage } from './images-avatars'
export { ImageType, getImage, AllImages } from './images-pokerbaazi'
export { getOFCFantasyCountImage, OFCFantasyLetters, OFCFantasyLettersType } from './images-ofc'

export const getLbRankImage = (lbRank: number) => {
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
