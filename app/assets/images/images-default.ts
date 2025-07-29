import { getSource } from '@baazi-games/rn-utils-images'
import { CustomImageSource } from '@components'

export const AllDefaultImages = [
  'default_avatar'
] as const

export type DefaultImageType = (typeof AllDefaultImages)[number]

const getDefaultImageResource = (key: DefaultImageType): { uri: string } | null => {
  switch (key) {
    case 'default_avatar':
      return getSource(require('./default-images/default-avatar.webp'))
    default:
      return null
  }
}

const DefaultImageMap = {}

export const getDefaultImage = (key: DefaultImageType): CustomImageSource => {
  if (!DefaultImageMap[key]) {
    DefaultImageMap[key] = getDefaultImageResource(key)
  }
  return DefaultImageMap[key]
}
