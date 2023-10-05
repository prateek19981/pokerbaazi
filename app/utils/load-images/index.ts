import { Device } from '@baazi-games/rn-utils-device'
import { CustomImagePreload } from '@components'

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

export const initRemoteImages = () => {
  return new Promise((resolve) => {
    try {
      CustomImagePreload(Object.values(getImages().remoteImages))
    } catch (error) {
      resolve(true)
    }
  })
}

export const getAvatarIcon = (avatarId = 1, store: any = null) => {
  avatarId = Number(avatarId % 29)

  const userAvatarConfig = store?.AppStaticConfigStore?.userAvatarConfig
  if (userAvatarConfig?.disabledAvatars) {
    const id = userAvatarConfig.disabledAvatars.find((id) => avatarId === Number(id))
    if (id) {
      return 'image_avatar_1'
    }
  }

  if (images[`image_avatar_${avatarId}`]) {
    return `image_avatar_${avatarId}`
  } else if (images[`tutorial_image_avatar_${avatarId}`]) {
    return `tutorial_image_avatar_${avatarId}`
  }
  return 'image_avatar_1'
}
