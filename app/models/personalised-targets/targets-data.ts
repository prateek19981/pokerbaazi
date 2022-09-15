import { subtractFromDate, TIME_HANDS } from "@baazi-games/js-common-utils"

export const claimsFilterValues = {
  type: '',
  startDate: subtractFromDate(null, 30, TIME_HANDS.DAYS),
  endDate: new Date(),
}

export const targetInitialData = {
  recentClaimsFilters: {
    ...claimsFilterValues
  },
  recentClaimsFiltersEdited: {
    ...claimsFilterValues
  },
  recentClaims: [],
  isLoadingRecentClaims: false,
  totalClaims: 0,
  isNextActiveTargetModalSeen: false,
  claimDetails: [],
  isLoadingClaimDetails: false,
  activeTargets: [],
  hasExpiredTargets: false,
  totalWinningAmount: 0,
  totalTicketsAmount: 0,
  totalRccAmount: 0,
  totalRcbAmount: 0,
  totalCashAmount: 0,
  isLoadingTargetDetails: false,
  targetDetails: {},
  milestoneDetails: [],
  isLoadingUserTargetSumary: true,
  expiredTargets: [],
  totalDetails: 0,
}
