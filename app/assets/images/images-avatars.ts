import { getRemoteSource } from '@baazi-games/rn-utils-images'
import { StoreRef } from '@models'
import { STATIC_IMAGE_CONFIG_BASE_URL } from '@assets'

export const AllAvatarImages = [
  'none',
  'image_avatar_1',
  'image_avatar_2',
  'image_avatar_3',
  'image_avatar_4',
  'image_avatar_5',
  'image_avatar_6',
  'image_avatar_7',
  'image_avatar_8',
  'image_avatar_9',
  'image_avatar_10',
  'image_avatar_11',
  'image_avatar_12',
  'image_avatar_13',
  'image_avatar_14',
  'image_avatar_15',
  'image_avatar_16',
  'image_avatar_17',
  'image_avatar_18',
  'image_avatar_19',
  'image_avatar_20',
  'image_avatar_21',
  'image_avatar_22',
  'image_avatar_23',
  'image_avatar_24',
  'image_avatar_25',
  'image_avatar_26',
  'image_avatar_27',
  'image_avatar_28',
  'tutorial_image_avatar_101',
  'tutorial_image_avatar_102',
  'tutorial_image_avatar_103',
  'tutorial_image_avatar_104',
  'tutorial_image_avatar_105',

  'image_avatar_2001',
  'image_avatar_2002',
  'image_avatar_2003',
  'image_avatar_2004',
  'image_avatar_2005',
  'image_avatar_2006'
] as const
export type AvatarImageType = typeof AllAvatarImages[number]
export const isValidAvatarImageType = (x: any): x is AvatarImageType => AllAvatarImages.includes(x)

const getAvatarResource = (key: AvatarImageType) => {
  switch (key) {
    case 'none' : return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-1.webp`)
    case 'image_avatar_1': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-1.webp`)
    case 'image_avatar_2': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-2.webp`)
    case 'image_avatar_3': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-3.webp`)
    case 'image_avatar_4': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-4.webp`)
    case 'image_avatar_5': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-5.webp`)
    case 'image_avatar_6': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-6.webp`)
    case 'image_avatar_7': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-7.webp`)
    case 'image_avatar_8': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-8.webp`)
    case 'image_avatar_9': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-9.webp`)
    case 'image_avatar_10': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-10.webp`)
    case 'image_avatar_11': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-11.webp`)
    case 'image_avatar_12': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-12.webp`)
    case 'image_avatar_13': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-13.webp`)
    case 'image_avatar_14': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-14.webp`)
    case 'image_avatar_15': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-15.webp`)
    case 'image_avatar_16': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-16.webp`)
    case 'image_avatar_17': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-17.webp`)
    case 'image_avatar_18': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-18.webp`)
    case 'image_avatar_19': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-19.webp`)
    case 'image_avatar_20': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-20.webp`)
    case 'image_avatar_21': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-21.webp`)
    case 'image_avatar_22': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-22.webp`)
    case 'image_avatar_23': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-23.webp`)
    case 'image_avatar_24': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-24.webp`)
    case 'image_avatar_25': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-25.webp`)
    case 'image_avatar_26': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-26.webp`)
    case 'image_avatar_27': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-27.webp`)
    case 'image_avatar_28': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-28.webp`)

    case 'image_avatar_2001': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-2001.webp`)
    case 'image_avatar_2002': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-2002.webp`)
    case 'image_avatar_2003': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-2003.webp`)
    case 'image_avatar_2004': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-2004.webp`)
    case 'image_avatar_2005': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-2005.webp`)
    case 'image_avatar_2006': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-2006.webp`)

    case 'tutorial_image_avatar_101': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/tutorial-avatar-1.webp`)
    case 'tutorial_image_avatar_102': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/tutorial-avatar-2.webp`)
    case 'tutorial_image_avatar_103': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/tutorial-avatar-3.webp`)
    case 'tutorial_image_avatar_104': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/tutorial-avatar-4.webp`)
    case 'tutorial_image_avatar_105': return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/tutorial-avatar-5.webp`)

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

  if (avatarId < 2001 || avatarId > 2006) {
    avatarId = Number(avatarId % 29)
  }

  const userAvatarConfig = StoreRef.store?.AppStaticConfigStore?.userAvatarConfig
  if (userAvatarConfig?.disabledAvatars) {
    const id = userAvatarConfig.disabledAvatars.find((id: number) => avatarId === Number(id))
    if (id) return 'image_avatar_1'
  }

  if (isValidAvatarImageType(`tutorial_image_avatar_${avatarId}`)) {
    return `tutorial_image_avatar_${avatarId}` as AvatarImageType
  }

  if (isValidAvatarImageType(`image_avatar_${avatarId}`)) {
    return `image_avatar_${avatarId}` as AvatarImageType
  }
  return 'image_avatar_1'
}
