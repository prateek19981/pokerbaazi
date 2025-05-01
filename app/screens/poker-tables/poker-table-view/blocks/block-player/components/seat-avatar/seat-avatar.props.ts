import { ImageType } from '@assets'
import { ACTIVE_AVATAR } from '@constants'

export interface SeatAvatarRef {
  flip: () => void
  setAvatar: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage?: string) => void
  setLbRank: (lbRank: number) => void
  getLbRank: () => number | undefined
  updateShouldShowPowerRing: (value: boolean) => void
}

export interface SeatAvatarProps {
  avatar?: number
}

export const getAvatarRingImageName = (lbRank = 0, isPowerUpActive = false): ImageType => {
  switch (lbRank) {
    case 1:
      return 'image_frame_avatar_lb_1'
    case 2:
      return 'image_frame_avatar_lb_2'
    case 3:
      return 'image_frame_avatar_lb_3'
    default:
      return isPowerUpActive ? 'aic_power_up_avatar_ring' : 'image_frame_avatar'
  }
}
