import { ACTIVE_AVATAR } from "@constants"

export interface TourneyWinnerInfoDetailsProps {
  userNickname: string
  avatarImage: any
  activeAvatar?: ACTIVE_AVATAR
  avatarExternalImage?: string
  subHeaderText?: string
  subHeaderTextStyle?: any
  tourneyDetailsStyle?: any
  bountyTextStyle?: any
  bounty?: number
  ticket?: any
  infoImage: any
}
