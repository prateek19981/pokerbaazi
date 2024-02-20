import { ACTIVE_AVATAR } from '@constants'
import { WinnerDataInterface } from '../../poker-modal-winner-popup.types'

export interface WinnerInfoDetailsProps {
  userNickname: string
  avatarImage: any
  activeAvatar?: ACTIVE_AVATAR
  avatarExternalImage?: string
  winnerData: WinnerDataInterface
  isCustomSubHeaderComponent?: boolean
  CustomSubHeaderComponent?: any
  subHeaderText1?: string | number
  subHeaderText2?: string | number
}
