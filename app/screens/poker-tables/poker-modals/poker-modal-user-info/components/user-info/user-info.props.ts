export interface UserInfoProps {
  onEditAvatar: FunctionType
  isOpponent: boolean
  username: string
  location: string
  stake: number | string
  stakeInBB: number | string
  device: string
  avatarId: number
  runMeterValue?: number
}
