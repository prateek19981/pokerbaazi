import FastImage from 'react-native-fast-image'

import { Logger } from '@baazi-games/rn-services-logger'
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

export const initImages = () => {
  let imagesToPreload = getImages().remoteImages
  if (Device.isIOS) {
    imagesToPreload = images
  }
  return new Promise((resolve) => {
    try {
      FastImage.preload(Object.values(imagesToPreload),
        () => { }, // onProgress
        (urls, loaded, skipped) => { // onComplete
          if (skipped > 0) {
            Logger.warn(`${skipped} images are not successfully preloaded.`)
          }
          resolve(true)
        })
    } catch (error) {
      resolve(true)
    }
  })
}

export const initRemoteImages = () => {
  return new Promise((resolve) => {
    try {
      FastImage.preload(Object.values(getImages().remoteImages),
        () => { }, // onProgress
        (urls, loaded, skipped) => { // onComplete
          if (skipped > 0) {
            Logger.warn(`${skipped} images are not successfully preloaded.`)
          }
          resolve(true)
        })
    } catch (error) {
      resolve(true)
    }
  })
}

export const NUMBER_OF_AVATARS = 27

export const getAvatarId = (avatarId = 1) => {
  if (typeof avatarId === 'string') {
    avatarId = parseInt(avatarId)
  }

  if (avatarId && avatarId > 0 && avatarId <= NUMBER_OF_AVATARS) {
    return avatarId
  } else {
    return 1
  }
}

export const getAvatarIcon = (avatarId = 1) => {
  if (typeof avatarId === 'string') {
    avatarId = parseInt(avatarId)
  }

  if (avatarId && avatarId > 0 && avatarId <= NUMBER_OF_AVATARS) {
    return 'avatar-' + avatarId
  } else {
    return 'avatar-1'
  }
}
