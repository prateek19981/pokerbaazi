export interface FooterProps {
  shouldShowTicketAvailability: boolean
  buttonDetails: any
  onButtonPress: FunctionType
  buttonDisabled: boolean
  canUserRegister: boolean
  isBonusChipsAllowed: boolean
  isBreak?: boolean
  buyIn?: number
  isUserError?: boolean
  showMainSatelliteNudge?: boolean
}
