import { Ref } from 'react'
import { images } from '@utils'

export interface SeatAvatarRef {
  flip: () => void
  setAvatar: (avatarId: number) => void
  setLbRank: (lbRank: number) => void
}

export interface SeatAvatarProps {
  ref: Ref<SeatAvatarRef>
  avatar?: number
}

export const getAvatarRing = (lbRank = 0) => {
  switch (lbRank) {
    case 1:
      return images.image_frame_avatar_lb_1
    case 2:
      return images.image_frame_avatar_lb_2
    case 3:
      return images.image_frame_avatar_lb_3
    default:
      return images.image_frame_avatar
  }
}
