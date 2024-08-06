export interface ActiveReferralCardProps {
  activeReferralItem: {
    userName: string
    signUpDate: string
    lastActive: string
    weeklyEarnings: number
    totalEarnings: number
    inactivityReason: string
    encryptedNumber: string
  }
  index: number
  isPrivateBannerVisible: boolean
  extraBottomPadding: boolean
}

export interface ExpiredReferralCardProps {
  expiredReferralItem: {
    signUpDate: string
    lastActive: string
    weeklyEarnings: number
    totalEarnings: number
    userName: string
    expiredDate: string
    reasonForInactivity: string
  }
  isExpiredCardHeaderVisible: boolean
  expiredEarningsCount: number
  isPrivateBannerVisible: boolean

}
