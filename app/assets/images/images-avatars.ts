import { getSource } from '@baazi-games/rn-utils-images'
import { StoreRef } from '@models'

export const AllAvatarImages = [
  'none',
  'image_avatar_1001',
  'image_avatar_1002',
  'image_avatar_1003',
  'image_avatar_1004',
  'image_avatar_1005',
  'image_avatar_1006',
  'image_avatar_1007',
  'image_avatar_1008',
  'image_avatar_1009',
  'image_avatar_1010',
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
] as const
export type AvatarImageType = typeof AllAvatarImages[number]
export const isValidAvatarImageType = (x: any): x is AvatarImageType => AllAvatarImages.includes(x)

const getAvatarResource = (key: AvatarImageType) => {
  switch (key) {
    case 'none' : return getSource(require('../../components/icon-avatar/assets/avatar-1.webp'))
    case 'image_avatar_1': return getSource(require('../../components/icon-avatar/assets/avatar-1.webp'))
    case 'image_avatar_2': return getSource(require('../../components/icon-avatar/assets/avatar-2.webp'))
    case 'image_avatar_3': return getSource(require('../../components/icon-avatar/assets/avatar-3.webp'))
    case 'image_avatar_4': return getSource(require('../../components/icon-avatar/assets/avatar-4.webp'))
    case 'image_avatar_5': return getSource(require('../../components/icon-avatar/assets/avatar-5.webp'))
    case 'image_avatar_6': return getSource(require('../../components/icon-avatar/assets/avatar-6.webp'))
    case 'image_avatar_7': return getSource(require('../../components/icon-avatar/assets/avatar-7.webp'))
    case 'image_avatar_8': return getSource(require('../../components/icon-avatar/assets/avatar-8.webp'))
    case 'image_avatar_9': return getSource(require('../../components/icon-avatar/assets/avatar-9.webp'))
    case 'image_avatar_10': return getSource(require('../../components/icon-avatar/assets/avatar-10.webp'))
    case 'image_avatar_11': return getSource(require('../../components/icon-avatar/assets/avatar-11.webp'))
    case 'image_avatar_12': return getSource(require('../../components/icon-avatar/assets/avatar-12.webp'))
    case 'image_avatar_13': return getSource(require('../../components/icon-avatar/assets/avatar-13.webp'))
    case 'image_avatar_14': return getSource(require('../../components/icon-avatar/assets/avatar-14.webp'))
    case 'image_avatar_15': return getSource(require('../../components/icon-avatar/assets/avatar-15.webp'))
    case 'image_avatar_16': return getSource(require('../../components/icon-avatar/assets/avatar-16.webp'))
    case 'image_avatar_17': return getSource(require('../../components/icon-avatar/assets/avatar-17.webp'))
    case 'image_avatar_18': return getSource(require('../../components/icon-avatar/assets/avatar-18.webp'))
    case 'image_avatar_19': return getSource(require('../../components/icon-avatar/assets/avatar-19.webp'))
    case 'image_avatar_20': return getSource(require('../../components/icon-avatar/assets/avatar-20.webp'))
    case 'image_avatar_21': return getSource(require('../../components/icon-avatar/assets/avatar-21.webp'))
    case 'image_avatar_22': return getSource(require('../../components/icon-avatar/assets/avatar-22.webp'))
    case 'image_avatar_23': return getSource(require('../../components/icon-avatar/assets/avatar-23.webp'))
    case 'image_avatar_24': return getSource(require('../../components/icon-avatar/assets/avatar-24.webp'))
    case 'image_avatar_25': return getSource(require('../../components/icon-avatar/assets/avatar-25.webp'))
    case 'image_avatar_26': return getSource(require('../../components/icon-avatar/assets/avatar-26.webp'))
    case 'image_avatar_27': return getSource(require('../../components/icon-avatar/assets/avatar-27.webp'))
    case 'image_avatar_28': return getSource(require('../../components/icon-avatar/assets/avatar-28.webp'))
    case 'image_avatar_1001': return getSource(require('../../components/icon-avatar/assets/avatar-1001.webp'))
    case 'image_avatar_1002': return getSource(require('../../components/icon-avatar/assets/avatar-1002.webp'))
    case 'image_avatar_1003': return getSource(require('../../components/icon-avatar/assets/avatar-1003.webp'))
    case 'image_avatar_1004': return getSource(require('../../components/icon-avatar/assets/avatar-1004.webp'))
    case 'image_avatar_1005': return getSource(require('../../components/icon-avatar/assets/avatar-1005.webp'))
    case 'image_avatar_1006': return getSource(require('../../components/icon-avatar/assets/avatar-1006.webp'))
    case 'image_avatar_1007': return getSource(require('../../components/icon-avatar/assets/avatar-1007.webp'))
    case 'image_avatar_1008': return getSource(require('../../components/icon-avatar/assets/avatar-1008.webp'))
    case 'image_avatar_1009': return getSource(require('../../components/icon-avatar/assets/avatar-1009.webp'))
    case 'image_avatar_1010': return getSource(require('../../components/icon-avatar/assets/avatar-1010.webp'))

    case 'tutorial_image_avatar_101': return getSource(require('../../components/icon-avatar/assets/tutorial-avatar-1.webp'))
    case 'tutorial_image_avatar_102': return getSource(require('../../components/icon-avatar/assets/tutorial-avatar-2.webp'))
    case 'tutorial_image_avatar_103': return getSource(require('../../components/icon-avatar/assets/tutorial-avatar-3.webp'))
    case 'tutorial_image_avatar_104': return getSource(require('../../components/icon-avatar/assets/tutorial-avatar-4.webp'))
    case 'tutorial_image_avatar_105': return getSource(require('../../components/icon-avatar/assets/tutorial-avatar-5.webp'))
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

  const userAvatarConfig = StoreRef.store?.AppStaticConfigStore?.userAvatarConfig
  if (userAvatarConfig?.disabledAvatars) {
    const id = userAvatarConfig.disabledAvatars.find((id: number) => avatarId === Number(id))
    if (id) return 'image_avatar_1'
  }

  if (isValidAvatarImageType(`tutorial_image_avatar_${avatarId}`)) {
    return `tutorial_image_avatar_${avatarId}` as AvatarImageType
  }

  if (avatarId < 1001 || avatarId > 1010) {
    avatarId = Number(avatarId % 29)
  }

  if (isValidAvatarImageType(`image_avatar_${avatarId}`)) {
    return `image_avatar_${avatarId}` as AvatarImageType
  }
  return 'image_avatar_1'
}
