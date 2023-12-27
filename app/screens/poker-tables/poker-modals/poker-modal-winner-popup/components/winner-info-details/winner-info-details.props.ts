import { WinnerDataInterface } from '../../poker-modal-winner-popup.types'

export interface WinnerInfoDetailsProps {
  userNickname: string
  avatarImage: any
  winnerData: WinnerDataInterface
  isCustomSubHeaderComponent?: boolean
  CustomSubHeaderComponent?: any
  subHeaderText1?: string | number
  subHeaderText2?: string | number
}
