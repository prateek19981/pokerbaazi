import { Device } from '@baazi-games/rn-utils-device'
import { getImage, ImageType } from '@assets'
import { CustomImagePreload } from '@components'
import { getRemoteSource } from '@baazi-games/rn-utils-images'
import { config } from '@config'

const defaultImagePack = require('./images.pokerbaazi')
const STATIC_IMAGE_CONFIG_BASE_URL = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets`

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

export const preloadTourneyNotificationImages = (): void => {
  const uris: string[] = Array.from({ length: 20 }, (_, index) =>
    getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/image-${index + 1}.webp`).uri
  )
  CustomImagePreload(uris)
}

export const getTourneyNotificationImage = (id: number): { uri: string } | null =>
  getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/micro-interactions/image-${id}.webp`)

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
