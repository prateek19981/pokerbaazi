import { ACTIVE_AVATAR } from '@constants'
import { WinnerDataInterface } from '../../poker-modal-winner-popup.types'

export interface HandStrengthWinnerProps {
  userNickname: string
  avatarImage: any
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  winnerData: WinnerDataInterface
  lottieRef: any
}
