import React, { forwardRef, JSX, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { BlockPersonalizedTargetsProps, BlockPersonalizedTargetsRef, ITargetData } from './block-personalized-targets.props'
import { CustomImage, CustomLinearGradient, CustomTouchableOpacity, CustomView } from '@components'
import { getImage } from '@assets'
import { styles } from './block-personalized-targets.styles'
import { GRADIENT_COLORS_OFC, GRADIENT_END, GRADIENT_START, ITargetDetailsRef, TARGET_DURATION, TargetDetails } from './components/target-details/target-details'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getCountDownTime } from '@services'
import { TargetDetailsOFC } from './components/target-details-ofc'
import { colors } from '@theme'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { getGameListType, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { MilestoneType } from '../../../../../types/personalised-targets'

export const BlockPersonalizedTargets = observer(forwardRef((props: BlockPersonalizedTargetsProps, ref: Ref<BlockPersonalizedTargetsRef>): JSX.Element | null => {
  const { table } = props

  const isFocused = useIsFocused()
  const navigation = useNavigation()
  const store = useStores()
  const { activeTargets } = store.PersonalisedTargetStoreV2
  const { lastSessionDate } = store.AppStateStore

  const [isVisible, setIsVisible] = useState<boolean>(false)
  const [isTargetActive, setIsTargetActive] = useState<boolean>(false)
  const targetDetailsRef = useRef<ITargetDetailsRef | null>(null)

  const targetAchieved = useRef<boolean>(false)
  const coinsAway = useRef<number>(0)
  const expiringSoon = useRef<boolean>(false)
  const timeout = useRef<Timeout>(null)
  const targetData = useRef<ITargetData | null>(null)

  const show = useCallback((data?: ITargetData): void => {
    if (data?.header) {
      targetData.current = data
      if (!isVisible) {
        setIsVisible(true)
      } else {
        trackEventCleverTap(TRACK_EVENTS.PT_GAME_TABLE_NUDGE_APPEARED, store.AuthStore, {
          case: targetData.current?.header || '',
          listType: getGameListType(table?.c?.gameState),
          gameType: table?.c?.gameState?.gameType,
          bigBlind: table?.c?.gameState?.gameBigBlind,
          minBuyIn: table?.c?.gameState?.gameMinBuyIn,
          maxBuyIn: table?.c?.gameState?.gameMaxBuyIn,
          activePlayers: table?.c?.gameState?.userSeats?.length,
          maxPlayers: table?.c?.gameState?.gameNumberOfSeats
        })
        targetDetailsRef.current?.animateTarget(data)
        table?.isOFC && !isTargetActive && setIsTargetActive(true)
      }
      clearTimeout(timeout.current ?? undefined)
      timeout.current = setTimeout(() => {
        targetDetailsRef.current?.resetAnimation()
      }, TARGET_DURATION * 5) as Timeout
    } else if (!isVisible) {
      setIsVisible(true)
    }
  }, [isVisible, table?.c?.gameState, table.isOFC, store.AuthStore, isTargetActive])

  const hide = useCallback((hideBlock: boolean = false): void => {
    if (isVisible) {
      targetDetailsRef.current?.resetAnimation(hideBlock)
    } else {
      targetDetailsRef.current = null
      setIsVisible(false)
      isTargetActive && setIsTargetActive(false)
    }
    targetData.current = null
  }, [isVisible, isTargetActive])

  const isFirstSessionOfTheDay = useCallback((): boolean => {
    if (lastSessionDate) {
      const newDate: Date = new Date(formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD))
      const lastDate: Date = new Date(formatDate(new Date(lastSessionDate), DATE_FORMAT.YYYY_MM_DD))
      // const diffInMilliseconds = Math.abs(newDate.getTime() - lastDate.getTime())
      // const diffInDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24))
      if (String(newDate) !== String(lastDate)) {
        store.AppStateStore.updateLastSessionDate(new Date().toString())
        return true
      } else {
        return false
      }
    } else {
      store.AppStateStore.updateLastSessionDate(new Date().toString())
      return true
    }
  }, [lastSessionDate, store.AppStateStore])

  const navigateToPtDetails = (): void => {
    trackEventCleverTap(TRACK_EVENTS.PT_GAME_TABLE_NUDGE_CLICKED, store.AuthStore, {
      case: targetData.current?.header || 'assigned',
      listType: getGameListType(table?.c?.gameState),
      gameType: table?.c?.gameState?.gameType,
      bigBlind: table?.c?.gameState?.gameBigBlind,
      minBuyIn: table?.c?.gameState?.gameMinBuyIn,
      maxBuyIn: table?.c?.gameState?.gameMaxBuyIn,
      activePlayers: table?.c?.gameState?.userSeats?.length,
      maxPlayers: table?.c?.gameState?.gameNumberOfSeats
    })
    const targetId = store.PersonalisedTargetStoreV2.getActiveTargetOnTable(table.roomId as string)
    navigation.navigate('PersonalisedTargetDetailsV2', { targetId, goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } })
  }

  const updateMilestoneAchieved = useCallback((): void => {
    const targetId = store.PersonalisedTargetStoreV2.getActiveTargetOnTable(table.roomId as string)
    const nextMilestone = store.PersonalisedTargetStoreV2.updateMyMissionMilestone(targetId)
    if (!nextMilestone) {
      targetAchieved.current = true
    } else {
      targetAchieved.current = false
    }
  }, [store.PersonalisedTargetStoreV2, table.roomId])

  const calculateAndDisplayTargets = useCallback((): void => {
    const targetId = store.PersonalisedTargetStoreV2.getActiveTargetOnTable(table.roomId as string) as string
    const activeTarget = activeTargets?.find?.((target) => target.targetId === targetId)

    if (activeTarget) {
      if (!isVisible) {
        setIsVisible(true)
        return
      }

      const { totalCoinsEarned = 0, totalCoinsConsumed = 0, totalHandsPlayed = 0, totalHandsConsumed = 0, toDate, fromDate, activeMilestone, activeRewards } = activeTarget
      if (!activeMilestone) return

      const activeMilestoneCoins = activeMilestone?.coins ?? 0
      const activeMilestoneHands = activeMilestone?.hands ?? 0
      const eligibleCoins = totalCoinsEarned - totalCoinsConsumed
      const eligibleHands = totalHandsPlayed - totalHandsConsumed
      const eligibleValue = activeMilestoneCoins ? eligibleCoins : eligibleHands
      const progressPercentage = (activeMilestoneCoins ? eligibleValue >= activeMilestoneCoins : eligibleValue >= (activeMilestone?.hands ?? 0))
        ? 100
        : Math.max(Math.min(100 * (eligibleValue / (activeMilestoneCoins || activeMilestone?.hands || 1)), 99.99), 0)
      const valuesToEarn = Math.max(activeMilestoneCoins ? activeMilestoneCoins - eligibleCoins : activeMilestoneHands - eligibleHands, 0)

      const coinsProgress = Math.max(Math.min(100 * (eligibleCoins / (activeMilestoneCoins || 1)), 100), 0)
      const handsProgress = Math.max(Math.min(100 * (eligibleHands / (activeMilestoneHands || 1)), 100), 0)
      const combinedProgress = activeMilestoneCoins && activeMilestoneHands ? (coinsProgress + handsProgress) / 2 : progressPercentage
      const nextTarget = activeRewards?.length && activeRewards?.find((milestone) => milestone.coins > eligibleCoins || milestone.hands > eligibleHands) as MilestoneType

      const nowDate: Date = new Date(formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD))
      const expireDate: Date = new Date(formatDate(new Date(toDate), DATE_FORMAT.YYYY_MM_DD))
      const createDate: Date = new Date(formatDate(new Date(fromDate), DATE_FORMAT.YYYY_MM_DD))
      const differenceInMS = Math.abs(nowDate.getTime() - expireDate.getTime())
      // const diffInHours = Math.floor(differenceInMS / (1000 * 60 * 60))
      const diffInMins = Math.floor(differenceInMS / (1000 * 60))
      const totalTargetMins = Math.floor((Math.abs(createDate.getTime() - expireDate.getTime())) / (1000 * 60))
      const remainingTimePercentage = (diffInMins / (totalTargetMins || 1)) * 100

      if (combinedProgress >= 100 && !targetAchieved.current) { // P0
        show({ header: 'Claim Reward', message: `${convertNumberToCommasKLC(eligibleValue)} ${activeMilestoneCoins ? 'coins' : 'hands'}`, achieved: true })
        updateMilestoneAchieved()
        coinsAway.current = 0
        expiringSoon.current = false
      } else if (progressPercentage >= 75 && coinsAway.current !== 2 && valuesToEarn) { // P1
        show({ header: `${convertNumberToCommasKLC(valuesToEarn)}`, message: `${activeMilestoneCoins ? 'coins' : 'hands'} away` })
        coinsAway.current = 2
      } else if (progressPercentage >= 50 && coinsAway.current === 0 && valuesToEarn) { // P1
        show({ header: `${convertNumberToCommasKLC(valuesToEarn)}`, message: `${activeMilestoneCoins ? 'coins' : 'hands'} away` })
        coinsAway.current = 1
      } else if (isFirstSessionOfTheDay()) { // P2
        show({ header: 'Mission Live', message: 'Check' })
      } else if (remainingTimePercentage <= 20 && !expiringSoon.current) {
        const expireTime = getCountDownTime(toDate)
        const targetExpiry = expireTime.includes('s') ? '1m' : expireTime
        show({ header: 'Expiring Soon', message: targetExpiry })
        expiringSoon.current = true
      }
      // TODO: [Manish] this code will be required for Phase-2 implementation
      // } else if (remainingTimePercentage <= 20 || diffInMins <= 30 || diffInMins <= 60 || diffInHours <= 24) { // P3
      //   const id = remainingTimePercentage <= 20 ? 0 : diffInMins <= 30 ? 1 : diffInMins <= 60 ? 2 : diffInHours <= 24 ? 3 : null
      //   if (id !== null && !expiringSoon.current.includes(id)) {
      //     expiringSoon.current.push(id)
      //     const expireTime = getCountDownTime(toDate)
      //     const targetExpiry = expireTime.includes('s') ? '1m' : expireTime
      //     show({ header: 'Expiring Soon', message: targetExpiry })
      //   }
      // }

      targetAchieved.current = !nextTarget
    } else if (isVisible) {
      hide(true)
    }
  }, [store.PersonalisedTargetStoreV2, table.roomId, activeTargets, isVisible, isFirstSessionOfTheDay, show, updateMilestoneAchieved, hide])

  useEffect(() => {
    if (isFocused && table.isReady && table.userSeated) {
      calculateAndDisplayTargets()
    }
    if (!table.userSeated) {
      targetDetailsRef.current?.resetAnimation()
    }
  }, [calculateAndDisplayTargets, isFocused, isVisible, activeTargets, table.isReady, table.userSeated])

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  if (table.isOFC) {
    return (
      <CustomLinearGradient
        start={GRADIENT_START}
        end={GRADIENT_END}
        colors={isTargetActive ? GRADIENT_COLORS_OFC : [colors.palette.transparent, colors.palette.transparent]}
        style={[styles.BlockPersonalizedTargetsOFC, isTargetActive && styles.Gradient]}
      >
        <CustomTouchableOpacity onPress={navigateToPtDetails} activeOpacity={0.8} style={[styles.PersonalizedTargetsOFC, isTargetActive && styles.ActivePersonalizedTargetsOFC]}>
          <TargetDetailsOFC ref={targetDetailsRef} setIsVisible={setIsVisible} setIsTargetActive={setIsTargetActive} />
          <CustomImage source={getImage('personalized_targets')} contentFit={'contain'} style={styles.PersonalizedTargetsIconOFC} />
        </CustomTouchableOpacity>
      </CustomLinearGradient>
    )
  } else {
    return (
      <CustomTouchableOpacity onPress={navigateToPtDetails} activeOpacity={0.8} style={[styles.BlockPersonalizedTargets, (table.isTableAllInFold || table.isSuperHoldem) && styles.AOFBlockPersonalizedTargets]}>
        <CustomView style={styles.BlockPersonalizedTargetsDetails}>
          <TargetDetails ref={targetDetailsRef} setIsVisible={setIsVisible} />
        </CustomView>
        <CustomImage source={getImage('personalized_targets')} contentFit={'contain'} style={styles.PersonalizedTargetsIcon} />
      </CustomTouchableOpacity>
    )
  }
}))
