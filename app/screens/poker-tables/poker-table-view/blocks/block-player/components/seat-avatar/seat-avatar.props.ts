import { Ref } from 'react'

export interface SeatAvatarRef {
  flip: () => void
  setAvatar?: (avatarId: number) => void
}

export interface SeatAvatarProps {
  ref: Ref<SeatAvatarRef>
  avatar?: number
}
