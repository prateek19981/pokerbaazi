const getImages = () => {
  return require('./images.pokerbaazi')
}

export const images = getImages().images

export { DeckType, CardType, CardFanType, getPokerDeckCardImage, getPokerDeckCardFanImage } from './images-poker-cards'
export { AvatarImageType, getAvatarIcon, getAvatarImage } from './images-avatars'
