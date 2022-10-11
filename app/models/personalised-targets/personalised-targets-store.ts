import { flow, types } from 'mobx-state-tree'

import { DATE_FORMAT, formatDate, subtractFromDate, TIME_HANDS } from '@utils'
import { CLAIMS_LIMIT, COINS_LEDGER_LIMIT, INITIAL_PAGE_NUM, RECORD_LIMIT, SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { Api } from '@services'

import { ERROR_CODES } from '../../services/account-api/network/api-error-code'
import { withRootStore } from '../extensions/with-root-store'

export const defaultFilterValues = {
  prizeTypeRCC: false,
  prizeTypeRCB: false,
  prizeTypeCommission: false,
  prizeTypeTicket: false,
  startDate: subtractFromDate(null, 30, TIME_HANDS.DAYS),
  endDate: new Date(),
  totalFilterCount: 0,
}

const personalisedTargetActions = self => ({

  clearClaimsFilters: () => {
    self.recentClaimsFiltersEdited = { ...defaultFilterValues }
  },

  updateClaimsFilters: (filters) => {
    self.recentClaimsFiltersEdited = { ...self.recentClaimsFiltersEdited, ...filters }
  },

  resetClaimDetails: () => {
    self.coinsLedger = []
    self.coinsLedgerTotalRecords = 0
  },

  resetTargetDetails: () => {
    self.targetDetails = {}
  },

  fetchCoinsLedger: flow(function* (targetId: number, increaseOffset = false) {

    if (!increaseOffset || (increaseOffset && self.coinsLedgerTotalRecords > self.coinsLedger.length)) {
      try {
        if (increaseOffset) {
          self.claimDetailsOffset += 1
        } else {
          self.claimDetailsOffset = 0
        }
        const params = { offset: self.claimDetailsOffset, target_id: targetId, limit: COINS_LEDGER_LIMIT, }
        const data = yield Api.getTargetCoinsDetails(params)
        const { coinsLedger, totalRecords } = data.msg
        self.coinsLedger = increaseOffset ? [...self.coinsLedger, ...coinsLedger] : coinsLedger
        self.coinsLedgerTotalRecords = totalRecords
        return data.msg
      } catch (error) {
        const errCode = error?.code
        switch (errCode) {
          case ERROR_CODES.TARGET_NOT_EXIST:
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: error.message,
            }, { translate: false, priority: ToasterPriority.HIGH })
            break
          default:
            self.rootStore.showApiError({
              error,
              defaultError: 'userClaimDetailsFailed',
              sentryLogText: 'fetchCoinsLedger',
            })
        }
      }
    }
  }),

  fetchRecentClaims: flow (function* (increaseOffset = false, isSummary = false) {

    if (self.filtersUpdated || !increaseOffset || (increaseOffset && self.totalRecentClaims > self.recentClaims.length)) {
      try {
        const { startDate, endDate, prizeTypeRCC, prizeTypeRCB, prizeTypeCommission, prizeTypeTicket } = self.recentClaimsFiltersEdited
        self.recentClaimsFilters = { ...self.recentClaimsFilters, ...self.recentClaimsFiltersEdited }

        if (increaseOffset) {
          self.recentClaimsOffset += 1
        } else {
          self.recentClaimsOffset = 0
        }

        const params: any = {
          offset: self.recentClaimsOffset,
          limit: CLAIMS_LIMIT,
          from_date: formatDate(startDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss),
          to_date: formatDate(endDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss),
        }
        if (!isSummary && (prizeTypeRCC || prizeTypeRCB || prizeTypeCommission || prizeTypeTicket)) {
          const type = []
          prizeTypeRCC && type.push('rcc')
          prizeTypeRCB && type.push('rcb')
          prizeTypeCommission && type.push('commission')
          prizeTypeTicket && type.push('ticket')
          params.prize_type = type.join(',')
        }

        const data = yield Api.getRecentClaims(params)

        const { claimsList, totalRecentClaims } = data.msg

        self.recentClaims = increaseOffset ? [...self.recentClaims, ...claimsList] : claimsList
        if (isSummary) self.recentClaimsSummary = claimsList
        self.totalRecentClaims = totalRecentClaims

      } catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'userRecentClaimsFailed',
          sentryLogText: 'fetchRecentClaims',
        })
      }
    }
  }),

  fetchUserTargetSummary: flow(function* () {
    try {
      const apiResp = yield Api.getUserTargetSummary()
      const {
        activeTargets = [],
        hasExpiredTargets = false,
        totalWinningAmount = 0,
        totalTicketsAmount = 0,
        totalRccAmount = 0,
        totalRcbAmount = 0,
        totalCashAmount = 0,
      } = apiResp.msg
      self.activeTargets = activeTargets
      self.hasExpiredTargets = hasExpiredTargets
      self.totalWinningAmount = totalWinningAmount
      self.totalTicketsAmount = totalTicketsAmount
      self.totalRccAmount = totalRccAmount
      self.totalRcbAmount = totalRcbAmount
      self.totalCashAmount = totalCashAmount
      return apiResp?.msg
    }
    catch (error) {
      self.rootStore.showApiError({
        error,
        defaultError: 'fetchUserTargetSummaryFailed',
        sentryLogText: 'fetchUserTargetSummary',
      })
    }
  }),

  fetchTargetDetails: flow (function* (targetId: number) {
    try {
      self.isLoadingTargetDetails = true
      const params: any = {
        target_id: targetId,
      }

      const data = yield Api.getTargetDetails(params)
      self.targetDetails = data.msg
      self.isLoadingTargetDetails = false
      return data.msg
    } catch (error) {
      self.isLoadingTargetDetails = false
      self.targetDetails = {}
      self.rootStore.showApiError({
        error,
        defaultError: 'userTargetDetailsFailed',
        sentryLogText: 'fetchTargetDetails',
      })
    }
  }),

  fetchExpiredTargets: flow(function* (pageNum?: number) {
    try {
      const params: any = [
        { key: 'limit', value: RECORD_LIMIT },
        { key: 'offset', value: pageNum }
      ]
      const data = yield Api.getExpiredTargets(params)
      const { expiredTargetsList, totalRecords } = data.msg
      let updatedList: any[]
      if (pageNum === INITIAL_PAGE_NUM) {
        updatedList = expiredTargetsList
      } else {
        updatedList = [...self.expiredTargets, ...expiredTargetsList]
      }
      self.expiredTargets = updatedList
      self.totalRecords = totalRecords
      return data.msg
    }
    catch (error) {
      self.rootStore.showApiError({
        error,
        defaultError: 'userExpiredTargetsFailed',
        sentryLogText: 'fetchExpiredTargets'
      })
    }
  }),

  claimTargetMilestone: flow(function* (milestoneId: number, targetId: number) {
    try {
      const params: any = { target_id: targetId, milestone_id: milestoneId }
      const data = yield Api.postClaimTargetMilestone(params)
      return data?.msg

    } catch (error) {
      const errCode = error?.code
      switch (errCode) {
        case ERROR_CODES.TARGET_NOT_EXIST:
        case ERROR_CODES.TARGET_PRIZE_NOT_VALID:
        case ERROR_CODES.TARGET_EXPIRED: self.rootStore.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: error.message,
        }, { translate: false, priority: ToasterPriority.HIGH })
          break
        default:
          self.rootStore.showApiError({
            error,
            defaultError: 'claimTargetMilestoneFailed',
            sentryLogText: 'claimTargetMilestone',
          })
      }
    }
  }),
})

export const PersonalisedTargetModel = types
  .model('PersonalisedTargetStore')
  .extend(withRootStore)
  .actions(personalisedTargetActions)
  .volatile(() => ({

    activeTargets: [],
    hasExpiredTargets: false,
    totalWinningAmount: 0,
    totalTicketsAmount: 0,
    totalRccAmount: 0,
    totalRcbAmount: 0,
    totalCashAmount: 0,
    isLoadingTargetDetails: false,
    targetDetails: {},
    expiredTargets: [],

    totalRecords: 0,
    isRewardClaimedModalVisible: false,

    coinsLedger: [],
    coinsLedgerTotalRecords: 0,

    recentClaimsFilters: { ...defaultFilterValues },
    recentClaimsFiltersEdited: { ...defaultFilterValues },
    recentClaims: [],
    recentClaimsSummary: [],
    totalRecentClaims: 0,
    recentClaimsOffset: 0,

  }))
  .views(self => ({
    get filtersUpdated () {
      let areFiltersUnchanged = true
      Object.keys(self.recentClaimsFilters).forEach(filterKey => {
        areFiltersUnchanged = areFiltersUnchanged && self.recentClaimsFiltersEdited[filterKey] === self.recentClaimsFilters[filterKey]
      })

      return !areFiltersUnchanged
    }
  }))
