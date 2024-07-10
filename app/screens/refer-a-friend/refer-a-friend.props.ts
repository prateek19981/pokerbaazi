export interface ActiveReferralCardProps {
    activeReferralItem: {
        userName: string // player name in api
        signUpDate: string
        lastActive: string
        weeklyEarnings: number
        totalEarnings: number
        inactivityReason: string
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
    isPrivateBannerVisible:boolean

}
