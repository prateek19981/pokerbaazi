import { WinnerDataInterface } from '../../poker-modal-winner-popup.types'

export interface TourneyRankWinnerProps {
  userNickname: string
  avatarImage: any
  winnerData: WinnerDataInterface
  lottieRef: any
  isSitNGo?: boolean
}
