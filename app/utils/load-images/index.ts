import { Device } from '@baazi-games/rn-utils-device'

const defaultImagePack = require('./images.pokerbaazi')

const getFinalImageBundle = (partnerImagePack?) => {
  const finalImagePack = {
    remoteImages: defaultImagePack.remoteImages,
    images: defaultImagePack.images
  }

  if (partnerImagePack?.remoteImages) {
    finalImagePack.remoteImages = { ...finalImagePack.remoteImages, ...partnerImagePack.remoteImages }
  }

  if (partnerImagePack?.images) {
    finalImagePack.images = { ...finalImagePack.images, ...partnerImagePack.images }

  }

  return finalImagePack
}

const getImages = () => {
  if (Device.isFree) {
    return getFinalImageBundle(require('./images.pokerfree'))
  } else if (Device.isSchool) {
    return getFinalImageBundle(require('./images.pokerschool'))
  } else {
    return getFinalImageBundle(require('./images.pokerbaazi'))
  }
}

export const images = getImages().images

export { DeckType, CardType, CardFanType, getPokerDeckCardImage, getPokerDeckCardFanImage } from './images-poker-cards'
export { EmojiImageType, EmojiPreset, getEmojiImage } from './images-emojis'
export { AvatarImageType, getAvatarIcon, getAvatarImage } from './images-avatars'
