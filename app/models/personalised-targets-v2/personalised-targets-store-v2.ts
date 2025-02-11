import { flow, types } from 'mobx-state-tree'

import { withRootStore } from '../extensions/with-root-store'
import { Api, getDateDiffInMilliseconds } from '@services'
import { LIFETIME_WINNINGS_SHIMMER_TYPES, PT_MODAL_SHOWN_ON_HOME_TYPES, PT_MODAL_TYPES, TARGET_DETAILS_SHIMMER_TYPES, TOURNEY_TYPE_DESC } from '@constants'
import { PtActiveTargetItemType } from '../../types/personalised-targets'
import { IActivePersonalizedTarget } from '../../screens/poker-tables/poker-table-view/blocks'

const personalisedTargetActions = (self) => ({

  openPtModal: (modalType, data = {}): void => {
    self.ptModalType = modalType
    self.ptModalData = data
  },

  closePtModal: (): void => {
    self.ptModalType = ''
  },

  updatePersonalisedTargets: (data): void => {
    const lifetimeClaimPrizeAmount = data?.lifetimeClaimPrizeAmount || 0
    const lifetimeTicketAmount = data?.lifetimeTicketAmount || 0

    const latestDetails = { lifetimeClaimPrizeAmount, lifetimeTicketAmount }
    const previousDetails = self.lifetimeWinningsMap

    const shimmerMapForLifetimeWinnings = {}

    Object.keys(self.shimmerMapForLifetimeWinnings).forEach((key) => {
      if (latestDetails[key] > (previousDetails[key] || 0)) {
        shimmerMapForLifetimeWinnings[key] = true
      } else {
        shimmerMapForLifetimeWinnings[key] = false
      }
    })

    self.shimmerMapForLifetimeWinnings = shimmerMapForLifetimeWinnings
    self.lifetimeWinningsMap = latestDetails
  },

  setIsVisitedClaimedRewardsScreen: (): void => {
    self.isVisitedClaimedRewardsScreen = true
  },

  resetPersonalisedTargetDetails: (): void => {
    self.targetDetails = {}
    self.shimmerMapForPtDetails = {
      [TARGET_DETAILS_SHIMMER_TYPES.COINS_EARNED]: false,
      [TARGET_DETAILS_SHIMMER_TYPES.HANDS_PLAYED]: false,
      [TARGET_DETAILS_SHIMMER_TYPES.CASHBACK_EARNED]: false,
      [TARGET_DETAILS_SHIMMER_TYPES.TICKETS_EARNED]: false
    }
    self.isLoadingPersonalisedTargetDetails = true
  },

  updatePersonalisedTargetDetails: (data): void => {
    const {
      targetId,
      totalCoinsConsumed,
      totalHandsConsumed,
      totalCoinsEarned,
      totalHandsPlayed,
      totalEarnedPrize
    } = data

    const totalCoinsAvailable = totalCoinsEarned - totalCoinsConsumed
    const totalHandsAvailable = totalHandsPlayed - totalHandsConsumed

    const latestDetails = {
      cashbackEarned: totalEarnedPrize.cashback,
      ticketsEarned: totalEarnedPrize.ticketCount,
      totalCoinsAvailable,
      totalHandsAvailable
    }

    const previousDetails = self.activeTargetDetailsMap.get(targetId) || {}

    const shimmerMapForPtDetails = {}

    Object.keys(self.shimmerMapForPtDetails).forEach((key) => {
      if (latestDetails[key] > (previousDetails[key] || 0)) {
        shimmerMapForPtDetails[key] = true
      } else {
        shimmerMapForPtDetails[key] = false
      }
    })

    self.activeTargetDetailsMap.set(targetId, latestDetails)
    self.shimmerMapForPtDetails = shimmerMapForPtDetails
    self.targetDetails = data
  },

  setSeenHowToEarnRewardModal: (): void => {
    self.isHowToEarnRewardModalSeen = true
  },

  setSeenWinningCriteriaModal: (): void => {
    self.isWinningCriteriaModalSeen = true
  },

  updateMyMissionEarnedCoins: (data): void => {
    data.forEach((item) => {
      self.activeTargets.forEach((target) => {
        if (target.targetId === +item.target_id) {
          target.totalCoinsEarned = +item.total_coins_earned
          target.totalHandsPlayed = +item.total_hands_played
        }
      })
    })
    self.activeTargets = JSON.parse(JSON.stringify(self.activeTargets))
  },

  updateMyMissionMilestone: (targetId): IActivePersonalizedTarget | null => {
    const activeTarget = self.activeTargets?.length && self.activeTargets.find((target) => target.targetId === targetId)
    if (activeTarget) {
      const { activeRewards } = activeTarget
      const activeMilestone = activeRewards?.find(
        (milestone) => milestone.coins > activeTarget.totalCoinsEarned - activeTarget.totalCoinsConsumed || milestone.hands > activeTarget.totalHandsPlayed - activeTarget.totalHandsConsumed
      )
      if (activeMilestone) {
        activeTarget.activeMilestone = activeMilestone
        self.personalisedTargetsV2 = Object.assign({}, self.personalisedTargetsV2)
        return activeMilestone
      }
    }
    return null
  },

  setActiveTargetsList: flow(function *(data: { active: Array<PtActiveTargetItemType>; hasTargets: boolean }) {
    const { hasTargets, active } = data || {}
    self.hasTargets = hasTargets
    self.activeTargets = active

    const currentTime = Date.now()

    // fetch target details
    if (self.activeTargets?.length) {
      self.activeTargets.forEach(async (target, index) => {
        const targetData = await Api.getUserPersonalisedTargetDetails({ target_id: target.targetId })
        if (targetData.msg) {
          self.activeTargets[index] = {...self.activeTargets[index], ...targetData.msg }
        }
        self.updateMyMissionMilestone(target.targetId)
      })
    }

    let activeTargetsMaxDate = self.activeTargetsSeenTillDate
    const activeTargetsToShowOnHome = [] as Array<PtActiveTargetItemType>
    const targetsToShowInHomeScreenModal = [] as Array<{
      type: PT_MODAL_SHOWN_ON_HOME_TYPES
      data: PtActiveTargetItemType
    }>
    const aboutToExpireTargets = [] as Array<{
      type: PT_MODAL_SHOWN_ON_HOME_TYPES
      data: PtActiveTargetItemType
    }>

    const { aboutToExpireTimeThresholdPercentage } = self.rootStore?.AppStaticConfigStore?.personalisedTargetConfig || {}

    active?.forEach((item) => {
      const { fromDate } = item || {}

      if (getDateDiffInMilliseconds(activeTargetsMaxDate, fromDate) > 0) {
        activeTargetsMaxDate = fromDate
      }
      const isSeen = getDateDiffInMilliseconds(self.activeTargetsSeenTillDate, fromDate) > 0
      if (isSeen && activeTargetsToShowOnHome.length < 2) {
        activeTargetsToShowOnHome.push(item)
      }
    })

    if (!activeTargetsToShowOnHome.length) {

      active?.forEach((item) => {
        const { claimableRewardCount, fromDate, targetId, toDate } = item || {}

        const previousDetails = self.activePromotionDetailsMap.get(targetId) || {}

        const isClaimableTarget = claimableRewardCount > (previousDetails.claimableRewardCount || 0)

        if (isClaimableTarget) {
          targetsToShowInHomeScreenModal.push({
            type: PT_MODAL_SHOWN_ON_HOME_TYPES.CLAIMABLE,
            data: item
          })
        }

        const totalTimeDuration = getDateDiffInMilliseconds(fromDate, toDate)
        const totalSecondsRemaining = getDateDiffInMilliseconds(currentTime, toDate)
        const remainingTimePercentage = (totalSecondsRemaining * 100) / totalTimeDuration

        const isAboutToExpire = !isClaimableTarget && !previousDetails.isAboutToExpireSeen && remainingTimePercentage <= (aboutToExpireTimeThresholdPercentage || 20)
        if (isAboutToExpire) {
          aboutToExpireTargets.push({
            type: PT_MODAL_SHOWN_ON_HOME_TYPES.ABOUT_TO_EXPIRE,
            data: item
          })
        }
        self.activePromotionDetailsMap.set(targetId, { claimableRewardCount, isAboutToExpireSeen: previousDetails.isAboutToExpireSeen || isAboutToExpire })
      })
      targetsToShowInHomeScreenModal.push(...aboutToExpireTargets)

      try {
        const fsPersonalisedTargets = self.rootStore.AppStateStore.personalisedTargets

        const result = yield Api.getUserPersonalisedTargets({ type: 'completed' })
        const completedTargets = result.msg?.completedTargets || []
        const expiredPersonalisedTargetIds = {}
        fsPersonalisedTargets?.forEach((item) => {
          if (item.targetId && item.expiryDate && item.isSeen === false) {
            expiredPersonalisedTargetIds[item.targetId] = 1
          }
        })

        completedTargets?.forEach((item) => {
          if (expiredPersonalisedTargetIds[item.targetId] === 1) {
            targetsToShowInHomeScreenModal.push({
              type: PT_MODAL_SHOWN_ON_HOME_TYPES.EXPIRED,
              data: item
            })
          }
        })
      } catch (error) {
        console.log(error)
      }
    }
    self.activeTargetsSeenTillDate = activeTargetsMaxDate
    self.activeTargetsToShowOnHome = activeTargetsToShowOnHome
    self.targetsToShowInHomeScreenModal = targetsToShowInHomeScreenModal
  }),

  getActiveTargetOnTable: (roomId: string): string | null => {
    self.isLoadingPersonalisedTargetTablePopupData = true
    let targetId = null
    const table = self.rootStore.PokerTables.openTables.find((table) => table?.roomId === roomId)
    if (table) {
      const gameState = table?.c?.gameState
      const { isAllInFold, isZoomGame, gameBigBlind, gameSmallBlind, pointValue, isOFC } = gameState
      const tournamentType = isAllInFold ? TOURNEY_TYPE_DESC.ALL_IN : isZoomGame ? TOURNEY_TYPE_DESC.ZOOM : TOURNEY_TYPE_DESC.CASH

      const target = self.activeTargets?.length && self.activeTargets.find(target => {
        const { stakes, gameTypes, ofpPoints, gameFormat } = target
        try {
          const isMiniGameType = gameTypes.find(gameType => gameType.minigameTypeId === table.gameId)
          const isStake = stakes.replace(/\s/g, '').split(',')?.find(stake => stake === `${gameSmallBlind}/${gameBigBlind}`)
          const isOFPpoint = ofpPoints.replace(/\s/g, '').split(',')?.find(points => points === `${pointValue}`)
          const isGameFormat = gameFormat.includes(`${tournamentType}`)
          if (isMiniGameType && isGameFormat && ((!isOFC && isStake) || (isOFC && isOFPpoint))) {
            return target
          }
        } catch (e) {
          return null
        }
        return null
      })
      if (target) {
        targetId = target.targetId
      }
    }
    return targetId
  },

  getPersonalisedTargetDetails: flow(function *(targetId) {
    try {
      self.isLoadingPersonalisedTargetDetails = true
      const data = yield Api.getUserPersonalisedTargetDetails({ target_id: targetId })

      self.updatePersonalisedTargetDetails(data?.msg)

      // return { activeRewards: data?.msg?.activeRewards || [], claimedRewards: data?.msg?.claimedRewards || []}
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'userTargetDetailsFailed', sentryLogText: 'fetchTargetDetails' })
    } finally {
      self.isLoadingPersonalisedTargetDetails = false
    }
  }),

  getPersonalisedTargets: flow(function *(type) {
    try {
      const data = yield Api.getUserPersonalisedTargets({ type })

      self.updatePersonalisedTargets(data?.msg)

      return { activeTargets: data?.msg?.activeTargets || [], completedTargets: data?.msg?.completedTargets || []}
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'userTargetDetailsFailed', sentryLogText: 'fetchTargetDetails' })
    }
  }),

  getPersonalisedTargetAllRewards: flow(function *() {
    try {
      const data = yield Api.getPersonalisedTargetAllRewards()
      return data.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'userTargetDetailsFailed', sentryLogText: 'fetchTargetDetails' })
    }
  }),

  getPersonalisedTargetGrindDetails: flow(function *(targetId, type) {
    try {
      const data = yield Api.getPersonalisedTargetGrindDetails(targetId, { type })
      const result = data.msg
      const targetDetails = self.targetDetails
      if ((type === 'coin' && result?.totalCoinsEarned !== targetDetails?.totalCoinsEarned)
      || (type === 'hand' && result?.totalHandsPlayed !== targetDetails?.totalHandsPlayed)) {
        self.getPersonalisedTargetDetails(targetId)
      }
      return result
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'userTargetDetailsFailed', sentryLogText: 'fetchTargetDetails' })
    }
  }),

  claimMilestoneOfPersonalisedTarget: flow(function *(targetId, milestoneId) {
    let isSuccess = false
    try {
      const payload = { target_id: targetId, milestone_id: milestoneId }
      yield Api.claimMilestoneOfPersonalisedTarget(payload)
      isSuccess = true
      return isSuccess
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'userClaimDetailsFailed', sentryLogText: 'fetchCoinsLedger' })
    } finally {
      if (isSuccess) {
        self.resetPersonalisedTargetDetails()
        self.getPersonalisedTargetDetails(targetId)
        self.rootStore.UserStore.getActivePromotions('', { personalise_target_data: true })
      }
    }
  })
})

export const PersonalisedTargetModelV2 = types
  .model('PersonalisedTargetStoreV2')
  .extend(withRootStore)
  .actions(personalisedTargetActions)
  .volatile(() => ({
    lifetimeClaimPrizeAmount: 0,
    lifetimeTicketAmount: 0,
    activeTargets: [] as PtActiveTargetItemType[],
    hasTargets: false,
    completedTargets: [],
    ptModalType: '' as PT_MODAL_TYPES,
    ptModalData: {},
    isVisibleUnlockRewardsInfoModal: false,
    isVisibleAllTicketsModal: false,
    allTicketsModalData: {},
    eligibleGamesModalData: {} as PtActiveTargetItemType,
    eligibleGamesModalScreenId: '',
    activeTargetsToShowOnHome: [],
    isLoadingPersonalisedTargetDetails: true,
    shimmerMapForPtDetails: {
      [TARGET_DETAILS_SHIMMER_TYPES.COINS_EARNED]: false,
      [TARGET_DETAILS_SHIMMER_TYPES.HANDS_PLAYED]: false,
      [TARGET_DETAILS_SHIMMER_TYPES.CASHBACK_EARNED]: false,
      [TARGET_DETAILS_SHIMMER_TYPES.TICKETS_EARNED]: false
    },
    shimmerMapForLifetimeWinnings: {
      [LIFETIME_WINNINGS_SHIMMER_TYPES.LIFETIME_CLAIM_PRIZE_AMOUNT]: false,
      [LIFETIME_WINNINGS_SHIMMER_TYPES.LIFETIME_TICKET_AMOUNT]: false
    },
    targetsToShowInHomeScreenModal: [] as Array<{
      type: PT_MODAL_SHOWN_ON_HOME_TYPES
      data: PtActiveTargetItemType
    }>,
    targetDetails: {
      totalCoinsEarned: 0,
      totalCoinsConsumed: 0,
      totalHandsPlayed: 0,
      totalHandsConsumed: 0,
      gameTypes: [] as Array<{
        minigameTypeId: number
        minigameTypeName: string
      }>,
      stakes: '',
      ofpPoints: '',
      gameFormat: '',
      targetId: '',
      targetName: '',
      totalPrize: {
        ticketAmount: 0,
        cashback: 0
      },
      totalEarnedPrize: {
        ticketAmount: 0,
        cashback: 0,
        ticketCount: 0
      },
      isWithdrawStreakEnabled: false,
      fromDate: '',
      toDate: '',
      creationDate: '',
      claimableRewardCount: 0,
      isMulticlaimable: false,
      ptStatus: '',
      targetType: '',
      activeRewards: [],
      claimedRewards: []
    }
  }))
  .props({
    activeTargetsSeenTillDate: '2023-12-17 13:19:51',
    activeTargetDetailsMap: types.optional(types.map(types.model({
      // isSeen: types.boolean,
      // claimableRewardCount: types.number,
      totalCoinsAvailable: types.number,
      totalHandsAvailable: types.number,
      cashbackEarned: types.number,
      ticketsEarned: types.number
    })), {}),
    isVisitedClaimedRewardsScreen: false,
    lifetimeWinningsMap: types.optional(types.model({
      lifetimeClaimPrizeAmount: types.optional(types.number, 0),
      lifetimeTicketAmount: types.optional(types.number, 0)
    }), {}),
    activePromotionDetailsMap: types.optional(types.map(types.model({
      // isSeen: types.boolean,
      claimableRewardCount: types.number,
      isAboutToExpireSeen: types.boolean
    })), {}),
    isHowToEarnRewardModalSeen: false,
    isWinningCriteriaModalSeen: false
  }).views((self) => ({
    getWithdrawStreakEnableActiveTargets: () => self.activeTargets.filter((target) => target.isWithdrawStreakEnabled)
  }))
