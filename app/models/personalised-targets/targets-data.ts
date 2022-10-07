import { subtractFromDate, TIME_HANDS } from "@baazi-games/js-common-utils"

export enum PrizeTypeEnum {
  RCC = 'RCC',
  RCB = 'RCB',
  COMMISSION = 'Commission',
  TICKET = 'Tournament Ticket',
}
export const defaultFilterValues = {
  prizeTypeRCC: false,
  prizeTypeRCB: false,
  prizeTypeCommission: false,
  prizeTypeTicket: false,
  startDate: subtractFromDate(null, 30, TIME_HANDS.DAYS),
  endDate: new Date(),
  totalFilterCount: 0,
}

export const targetInitialData = {
  recentClaimsFilters: {
    ...defaultFilterValues
  },
  recentClaimsFiltersEdited: {
    ...defaultFilterValues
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
  isLoadingUserTargetSummary: true,
  expiredTargets: [],
  totalDetails: 0,
  totalRecords: 0,
  showEligibilityModal: false
}
