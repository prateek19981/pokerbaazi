import { flow, types } from "mobx-state-tree"

import { DATE_FORMAT, formatDate } from "@utils"
import { CLAIMS_INITIAL_PAGE_NUM, CLAIMS_LIMIT, DETAILS_INITIAL_PAGE_NUM, DETAILS_LIMIT, INITIAL_PAGE_NUM, RECORD_LIMIT, SNACKBAR_STATUS } from '@constants'
import { Api } from "@services"

import { ERROR_CODES } from '../../services/account-api/network/api-error-code'
import { withRootStore } from "../extensions/with-root-store"
import { defaultFilterValues, targetInitialData } from "./targets-data"

export const PersonalisedTargetModel = types
  .model('PersonalisedTargetStore')
  .extend(withRootStore)
  .volatile(() => ({
    ...targetInitialData,
    milestoneClaimId: 0,
    isTargetClaimModalVisible: false,
    isRewardClaimedModalVisible: false,
    isClaimTriggered: false
  }))
  .actions((self) => {
    const updateDetailsData = (data) => {
      self.claimDetails = data
    }

    const updateTotalRecords = (data) => {
      self.totalDetails = data
    }

    const fetchClaimDetails = flow(function* (targetId: number, pageNum = 0) {
      try {
        self.isLoadingClaimDetails = true
        const params = [
          { key: 'offset', value: pageNum },
          { key: 'target_id', value: targetId },
          { key: 'limit', value: DETAILS_LIMIT },
        ]
        const data = yield Api.getClaimDetails(params)
        const { claimsList, totalRecords } = data.msg
        let updatedDetailsList
        if (pageNum === DETAILS_INITIAL_PAGE_NUM) {
          updatedDetailsList = claimsList
        } else {
          updatedDetailsList = [...self.claimDetails, ...claimsList]
        }
        updateDetailsData(updatedDetailsList)
        updateTotalRecords(totalRecords)
        self.isLoadingClaimDetails = false
        return data.msg
      } catch (error) {
        self.isLoadingClaimDetails = false
        const errCode = error?.code
        switch (errCode) {
          case ERROR_CODES.TARGET_NOT_EXIST: self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: error.message,
            translate: false
          })
            break
          default:
            self.rootStore.showApiError({
              error,
              defaultError: 'userClaimDetailsFailed',
              sentryLogText: 'fetchClaimDetails',
            })
        }
      }
    })

    const resetClaimDetails = () => {
      updateDetailsData([])
      updateTotalRecords(0)
    }

    const updateClaimsData = (data) => {
      self.recentClaims = data
    }

    const updateClaimRecords = (data) => {
      self.totalClaims = data
    }

    const resetClaims = () => {
      self.recentClaims = []
    }
    const setShowEligibilityModal = (value: boolean) => {
      self.showEligibilityModal = value
    }

    const updateRewardClaimedModal = (value: boolean) => {
      self.isRewardClaimedModalVisible = value
      if (!value) {
        self.milestoneClaimId = 0
        self.isClaimTriggered = false
      }
    }

    const fetchRecentClaims = flow (function* (filters, pageNum = 0) {
      let areFiltersUnchanged = true
      Object.keys(filters).forEach(filterKey => {
        areFiltersUnchanged = areFiltersUnchanged && filters[filterKey] === self.recentClaimsFilters[filterKey]
      })

      if (!areFiltersUnchanged || self.totalClaims > CLAIMS_LIMIT * (pageNum + 1) || pageNum === CLAIMS_INITIAL_PAGE_NUM) {
        try {
          const { startDate, endDate, prizeTypeRCC, prizeTypeRCB, prizeTypeCommission, prizeTypeTicket } = filters
          self.recentClaimsFilters = { ...self.recentClaimsFilters, ...filters }
          self.isLoadingRecentClaims = true
          const params = [
            { key: 'offset', value: pageNum || 0 },
            { key: 'limit', value: CLAIMS_LIMIT },
            { key: 'from_date', value: formatDate(startDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) },
            { key: 'to_date', value: formatDate(endDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) },
          ]
          if (prizeTypeRCC || prizeTypeRCB || prizeTypeCommission || prizeTypeTicket) {
            const type = []
            prizeTypeRCC && type.push('rcc')
            prizeTypeRCB && type.push('rcb')
            prizeTypeCommission && type.push('commission')
            prizeTypeTicket && type.push('ticket')
            params.push({ key: 'prize_type', value: type.join(',') })
          }

          const data = yield Api.getRecentClaims(params)
          const { claimsList, totalRecords } = data.msg
          let updatedClaimsList
          if (pageNum === CLAIMS_INITIAL_PAGE_NUM) {
            updatedClaimsList = claimsList
          } else {
            updatedClaimsList = [...self.recentClaims, ...claimsList]
          }
          updateClaimsData(updatedClaimsList)
          updateClaimRecords(totalRecords)
          self.isLoadingRecentClaims = false
          return data.msg
        } catch (error) {
          self.isLoadingRecentClaims = false
          self.rootStore.showApiError({
            error,
            defaultError: 'userRecentClaimsFailed',
            sentryLogText: 'fetchRecentClaims',
          })
        }
      }
    })

    const clearClaimsFilters = () => {
      self.recentClaimsFiltersEdited = { ...defaultFilterValues }
    }

    const updateClaimsFilters = (filters) => {
      self.recentClaimsFiltersEdited = { ...self.recentClaimsFiltersEdited, ...filters }
    }

    const fetchUserTargetSummary = flow(function* () {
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
        self.isLoadingUserTargetSummary = false
        return apiResp?.msg
      }
      catch (error) {
        self.isLoadingUserTargetSummary = false
        self.rootStore.showApiError({
          error,
          defaultError: 'fetchUserTargetSummaryFailed',
          sentryLogText: 'fetchUserTargetSummary',
        })
      }
    })
    const fetchTargetDetails = flow (function* (targetId: number) {
      try {
        self.isLoadingTargetDetails = true
        const params: any = {
          target_id: targetId,
        }

        const data = yield Api.getTargetDetails(params)
        self.milestoneDetails = data.msg.targetList
        const { targetName, fromDate, toDate, totalCoinsConsumed, totalCoinsEarned, isExpired, totalClaimsCount, totalClaimedPrizeAmount, stakes, gameTypes, tournamentTypes, isAllStakesIncluded } = data.msg
        self.targetDetails = { targetName, fromDate, toDate, totalCoinsConsumed, totalCoinsEarned, isExpired, totalClaimsCount, totalClaimedPrizeAmount, stakes, gameTypes, tournamentTypes, isAllStakesIncluded }
        self.isLoadingTargetDetails = false
        return data.msg
      } catch (error) {
        self.isLoadingTargetDetails = false
        self.targetDetails = {}
        self.milestoneDetails = []
        self.rootStore.showApiError({
          error,
          defaultError: 'userTargetDetailsFailed',
          sentryLogText: 'fetchTargetDetails',
        })
      }
    })

    const resetTargetDetails = flow(function* () {
      self.targetDetails = {}
      self.milestoneDetails = []
    })

    const fetchExpiredTargets = flow(function* (pageNum?: number) {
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
    })

    const setClaimModalVisible = flow(function* (status: boolean) {
      self.isTargetClaimModalVisible = status
    })

    const setMilestoneClaimId = flow(function* (milestoneId: number) {
      self.milestoneClaimId = milestoneId
    })
    return {
      fetchClaimDetails,
      fetchExpiredTargets,
      fetchTargetDetails,
      fetchUserTargetSummary,
      fetchRecentClaims,
      clearClaimsFilters,
      updateClaimsFilters,
      resetClaims,
      setClaimModalVisible,
      setMilestoneClaimId,
      updateRewardClaimedModal,
      setShowEligibilityModal,
      resetClaimDetails,
      resetTargetDetails
    }
  })
  .actions((self) => ({
    claimTargetMilestone: flow(function* (milestoneId: number, targetId: number) {
      try {
        const params: any = {
          target_id: targetId,
          milestone_id: milestoneId
        }
        const data = yield Api.postClaimTargetMilestone(params)
        self.isTargetClaimModalVisible = false
        self.isClaimTriggered = true
        self.fetchTargetDetails(targetId)
        return data?.msg
      }
      catch (error) {
        const errCode = error?.code
        switch (errCode) {
          case ERROR_CODES.TARGET_EXPIRED: self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: error.message,
            translate: false
          })
            break
          default:
            self.rootStore.showApiError({
              error,
              defaultError: 'claimTargetMilestoneFailed',
              sentryLogText: 'claimTargetMilestone'
            })
        }
      }
    }),
  }))
