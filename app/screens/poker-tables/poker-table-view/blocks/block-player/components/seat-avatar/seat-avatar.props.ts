import { ACTIVE_AVATAR } from '@constants'
import { Ref } from 'react'

export interface SeatAvatarRef {
  flip: () => void
  setAvatar: (avatarId: number, activeAvatar?: ACTIVE_AVATAR, avatarExternalImage?: string) => void
  setLbRank: (lbRank: number) => void
  getLbRank: () => number | undefined
}
export interface SeatAvatarProps {
  ref: Ref<SeatAvatarRef>
  avatar?: number
}

export const getAvatarRing = (lbRank = 0) => {
  switch (lbRank) {
    case 1:
      return 'image_frame_avatar_lb_1'
    case 2:
      return 'image_frame_avatar_lb_2'
    case 3:
      return 'image_frame_avatar_lb_3'
    default:
      return 'image_frame_avatar'
  }
}
