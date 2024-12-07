import { Device } from '@baazi-games/rn-utils-device'
import { getImage, ImageType } from '@assets'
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

/**
 * expects an object with different image types, and those having the array of keys of images to be pre-loaded
 * @param imagesObject { [s: string]: ImageType[] }
 */
export const preloadRemoteImages = (imagesObject: { [s: string]: ImageType[] }): void => {
  for (const [, value] of Object.entries(imagesObject)) {
    if (Array.isArray(value)) {
      const imagesToPreload = value
        .map(v => {
          const image = getImage(v)
          return image && typeof image === 'object' ? image.uri : null
        })
        .filter(Boolean) as string[] // Filter out null or undefined values directly
      if (imagesToPreload.length > 0) {
        CustomImagePreload(imagesToPreload)
      }
    }
  }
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
export { REMOTE_ASSETS_BASE_URL, APP_STATIC_IMAGE_URL } from './images.pokerbaazi.ts'
