export interface UserInfoProps {
  onEditAvatar: FunctionType
  onRunMeterPress: FunctionType
  isOpponent: boolean
  username: string
  location: string
  stake: number | string
  stakeInBB: number | string
  device: string
  avatarId: number
  runMeterValue?: number
}
