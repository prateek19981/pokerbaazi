import { getImageSource } from './image.utils'

export const AllAvatarImages = [
  'image_avatar_1',
  'image_avatar_2',
  'image_avatar_3',
  'image_avatar_4',
  'image_avatar_5',
  'image_avatar_6',
  'image_avatar_7',
  'image_avatar_8',
] as const
export type AvatarImageType = typeof AllAvatarImages[number]
export const isValidAvatarImageType = (x: any): x is AvatarImageType => AllAvatarImages.includes(x)

const getAvatarResource = (key: AvatarImageType) => {
  switch (key) {
    case 'image_avatar_1': return getImageSource(require('./assets/avatar/avatar-1.webp'))
    case 'image_avatar_2': return getImageSource(require('./assets/avatar/avatar-2.webp'))
    case 'image_avatar_3': return getImageSource(require('./assets/avatar/avatar-3.webp'))
    case 'image_avatar_4': return getImageSource(require('./assets/avatar/avatar-4.webp'))
    case 'image_avatar_5': return getImageSource(require('./assets/avatar/avatar-5.webp'))
    case 'image_avatar_6': return getImageSource(require('./assets/avatar/avatar-6.webp'))
    case 'image_avatar_7': return getImageSource(require('./assets/avatar/avatar-7.webp'))
    case 'image_avatar_8': return getImageSource(require('./assets/avatar/avatar-8.webp'))
    default:
      return null
  }
}

const AvatarsImageMap = {}

export const getAvatarImage = (key: AvatarImageType) => {
  if (!AvatarsImageMap[key]) {
    AvatarsImageMap[key] = getAvatarResource(key)
  }
  return AvatarsImageMap[key]
}

export const getAvatarIcon = (avatarId = 1): AvatarImageType => {
  avatarId = Number(avatarId % 9)
  if (isValidAvatarImageType(`image_avatar_${avatarId}`)) {
    return `image_avatar_${avatarId}` as AvatarImageType
  }
  return 'image_avatar_1'
}
