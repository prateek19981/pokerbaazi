import { Ref } from 'react'
import { images } from '@utils'

export interface SeatAvatarRef {
  flip: () => void
  setAvatar: (avatarId: number) => void
  setLbRank: (lbRank: number) => void
  getLbRank: () => number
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
