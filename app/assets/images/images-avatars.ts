import { getRemoteSource } from '@baazi-games/rn-utils-images'
import { StoreRef } from '@models'
import { STATIC_IMAGE_CONFIG_BASE_URL } from '@assets'

export const getAvatarImage = (avatarId: number): { uri: string } => {
  const allUniqueAvatarIds = StoreRef.store?.AppStaticConfigStore.allUniqueAvatarIds
  if (allUniqueAvatarIds?.[avatarId]) {
    return { uri: allUniqueAvatarIds[avatarId] }
  } else {
    return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar-new/avatar-1.webp`)
  }
}

export const getAvatarIcon = (avatarId = 1): number => {
  const allUniqueAvatarIds = StoreRef.store?.AppStaticConfigStore.allUniqueAvatarIds
  if (allUniqueAvatarIds?.[avatarId]) {
    return avatarId
  } else {
    return 1
  }
}
