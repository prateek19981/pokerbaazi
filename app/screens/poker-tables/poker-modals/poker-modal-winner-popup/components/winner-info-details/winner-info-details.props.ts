import { WinnerDataInterface } from '../../poker-modal-winner-popup.types'

export interface WinnerInfoDetailsProps {
  userNickname: string
  avatarImage: any
  winnerData: WinnerDataInterface
  subHeaderText1?: string | number
  subHeaderText2?: string | number
}
