import React, { useRef, useState, useCallback, useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import Reanimated, { useAnimatedStyle, useSharedValue, interpolate } from 'react-native-reanimated'

import { CircularProgress, CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { TRACK_EVENTS, animateTiming, delay, trackEventCleverTap, getMillis } from '@utils'

import { getImage } from '@assets'
import { useStores } from '@models'
import { colors } from '@theme'

import { PokerTableViewOFC } from 'app/models/poker-tables/poker-table-view-ofc'
import { DURATION_BLOCKS } from '../../poker-table-view-ofc.config'
import { styles } from './rewards-button-ofc.styles'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { COIN_TYPE } from '@constants'

interface OFCRewardsButtonProps {
  table: PokerTableViewOFC
  sharedComponents: SharedComponentsRef
}

interface OFCSlab {
  slabNumber?: number
  slabStartRange?: number
  slabEndRange?: number
  cashbackPercent?: number
  totalClaimedCount?: number
}

interface OFCSlabResponse {
  slab_no: number
  slab_start: number
  slab_end: number
  cashback_percent: number
  total_claimed_count?: number
}

interface OFCReward {
  category: string
  currentCoins?: number
  consumedCoins?: number
  promotionEndTime: string
  slab: OFCSlab[]
}

interface OFCRewardResponse {
  category: string
  current_coins?: number
  coins_consumed?: number
  promotion_end_time: string
  slab: OFCSlabResponse[]
}

export interface OFCRewardSavedData {
  slabNumber?: number
  currentCoins?: number
  previousRewardsDate?: string
  hideUpcomingSlab?: boolean
  hideResetMessage?: boolean
}

const getRemainingTime = (timeInMillis: number) => {
  const timeInSeconds = Math.floor(timeInMillis / 1000)
  if (timeInSeconds < 60) {
    return `${timeInSeconds} ${timeInSeconds > 1 ? 'secs' : 'sec'}`
  } else {
    const timeInMinutes = Math.floor(timeInSeconds / 60)
    if (timeInMinutes < 60) {
      return `${timeInMinutes} ${timeInMinutes > 1 ? 'mins' : 'min'}`
    } else {
      const timeInHours = Math.floor(timeInMinutes / 60)
      if (timeInHours < 24) {
        return `${timeInHours} ${timeInHours > 1 ? 'hrs' : 'hr'}`
      } else {
        const timeInDays = Math.floor(timeInHours / 24)
        return `${timeInDays} ${timeInDays > 1 ? 'days' : 'day'}`
      }
    }
  }
}

export const RewardsButtonOFCComponent = observer((props: OFCRewardsButtonProps) => {
  const { table } = props
  const store = useStores()
  const navigation = useNavigation()

  const buttonScale = useSharedValue(1, true)
  const textContainerWidth = useSharedValue(0, true)

  const [rewardsText, setRewardsText] = useState<string>('')
  const [ofcRewardVisible, setOfcRewardVisible] = useState<boolean>(false)
  const activeCategories = useRef(null)
  const circleRef = useRef(null)
  const progress = useRef(0)
  const [isFetchedOfcTableCategory, setIsFetchedOfcTableCategory] = useState(false)

  const { currentCoins, ofcRewardsStatus } = store.MissionsStore

  const getOfcTableCategory = useRef(async (points: number): Promise<string> => {
    if (!activeCategories.current) {
      const response = await store.OfcRewardsStore.fetchActiveCategories('micro')
      if (!response?.error) activeCategories.current = response
    }
    if (activeCategories.current) {
      return Object.keys(activeCategories.current).find((item) => activeCategories.current[item].includes(String(points))) || ''
    }
    return ''
  }).current

  const handleOpenOfcRules = useCallback(async () => {
    const ofcTableCategory: string = await getOfcTableCategory(table.pointValue || 0)
    trackEventCleverTap(TRACK_EVENTS.TABLE_OFP_REWARDS_CLICKED, store.AuthStore, {
      current_coins: currentCoins,
      points: table.c?.gameState?.pointValue,
      max_players: table.numberOfSeats,
      active_players: table.c?.gameState?.userSeats.length
    })
    navigation.navigate('OfcPromotionScreen', { selectedCategory: ofcTableCategory, goBackRoute: 'PokerTableMain' })
  }, [table])

  // for testing purposes
  const animateButton = async() => {
    trackEventCleverTap(TRACK_EVENTS.TABLE_OFP_REWARDS_NUDGE_TRIGGERED, store.AuthStore, {
      current_coins: currentCoins,
      points: table.c?.gameState?.pointValue,
      max_players: table.numberOfSeats,
      active_players: table.c?.gameState?.userSeats.length
    })
    await animateTiming(textContainerWidth, 1, { duration: 800 })
    await delay(DURATION_BLOCKS.OFC_REWARDS_SHOW)
    await animateTiming(textContainerWidth, 0, { duration: 500 })
    await delay(800)
    await animateTiming(buttonScale, 1.25, { duration: 700 })
    await animateTiming(buttonScale, 1, { duration: 700 })
  }

  const buttonStyle = useAnimatedStyle(() =>
    ({ transform: [{ scale: buttonScale.value }] }), [])

  const textContainerStyle = useAnimatedStyle(() => {
    const opacity = interpolate(textContainerWidth.value, [0, 1], [0, 1])
    return {
      opacity,
      transform: [{ translateX: interpolate(textContainerWidth.value, [0, 1], [-278, -288]) }]
    }
  }, [])

  const formatPusherResponse = useRef((response: OFCRewardResponse[]): OFCReward[] => {
    const result = []

    response.forEach((value: OFCRewardResponse) => {
      const slabs = []
      value.slab.forEach((slab: OFCSlabResponse) => {
        const slabData = {
          slabNumber: slab.slab_no,
          slabStartRange: slab.slab_start || 0,
          slabEndRange: slab.slab_end || slab.slab_start,
          cashbackPercent: slab.cashback_percent,
          totalClaimedCount: slab.total_claimed_count,
        }
        slabs.push(slabData)
      })

      const resultData = {
        slab: slabs,
        category: value.category,
        currentCoins: value.current_coins || 0,
        consumedCoins: value.coins_consumed,
        promotionEndTime: value.promotion_end_time,
      }

      result.push(resultData)
    })

    return result
  }).current

  const show = useCallback(async (response: OFCRewardResponse[]) => {
    const ofcTableCategory: string = await getOfcTableCategory(table.pointValue || 0)

    if (!ofcTableCategory) return

    const { ofcRewardsPercentage, ofcRewardsResetTime, ofcRewardsMessages } = store.AppStaticConfigStore.ofcRewardsConfig
    const { ofcRewards } = store.MissionsStore
    const { hideUpcomingSlab, slabNumber, hideResetMessage, currentCoins: previousCoins } = ofcRewards[ofcTableCategory] || {}

    const formattedRewardsData: OFCReward[] = formatPusherResponse(response)

    const currentReward: OFCReward = formattedRewardsData.find(reward => reward.category === ofcTableCategory)

    if (currentReward) {
      store.MissionsStore.updateCurrentCoins(currentReward.currentCoins)
      const maxCoins = currentReward.slab[currentReward.slab.length - 1].slabStartRange
      let currentSlab: OFCSlab = currentReward.slab.reverse().find(slab => (currentReward.currentCoins >= slab.slabStartRange)) || { slabNumber: 0 }
      if (currentSlab.slabEndRange === currentReward.currentCoins && currentSlab.slabStartRange !== currentSlab.slabEndRange) {
        currentSlab = currentReward.slab.find(slab => slab.slabNumber === currentSlab.slabNumber + 1)
      }
      const nextSlab: OFCSlab = currentReward.slab.find(slab => slab.slabNumber === currentSlab.slabNumber + 1)
      const numberOfCoins: number = nextSlab?.slabStartRange - currentReward?.currentCoins
      const percentageRemaining: number = parseInt(`${(numberOfCoins / nextSlab?.slabStartRange) * 100}`) || 100

      progress.current = 100 * (((currentReward.currentCoins) / ((nextSlab?.slabStartRange || currentSlab.slabEndRange || 1))))
      progress.current = Math.min(Math.max(progress.current, 0.01), 100)
      circleRef.current?.animate(progress.current)
      setOfcRewardVisible(true)

      const displayMissionActive = !previousCoins && currentReward.currentCoins
      const slabUpdated = currentSlab.slabNumber && currentSlab.cashbackPercent && (slabNumber !== currentSlab.slabNumber || currentReward.currentCoins >= maxCoins)
      const upcomingSlab = !hideUpcomingSlab && percentageRemaining <= ofcRewardsPercentage && numberOfCoins > 0 && nextSlab?.cashbackPercent

      const remainingResetTimeInMillis: number = Number(getMillis(currentReward.promotionEndTime)) - Date.now()
      const resetReward = !hideResetMessage && remainingResetTimeInMillis > 0 && remainingResetTimeInMillis < ofcRewardsResetTime

      const rewardsData: OFCRewardSavedData = {
        slabNumber: currentSlab.slabNumber,
        currentCoins: currentReward.currentCoins || 0
      }

      let text = ''
      if (displayMissionActive) {
        text = ofcRewardsMessages?.mission_active
      } else if (slabUpdated) {
        text = ofcRewardsMessages?.redeem_cashback?.replace?.('__CASHBACK_PERCENT__', currentSlab.cashbackPercent)
      } else if (upcomingSlab) {
        text = ofcRewardsMessages?.few_coins_away?.replace?.('__NUM_OF_COINS__', numberOfCoins).replace?.('__CASHBACK_PERCENT__', nextSlab.cashbackPercent)
        rewardsData.hideUpcomingSlab = true
      } else if (resetReward) {
        text = ofcRewardsMessages?.mission_reset?.replace?.('__RESET_TIME__', getRemainingTime(remainingResetTimeInMillis))
        rewardsData.hideResetMessage = true
      }

      if (text) {
        setRewardsText(text)
        animateButton()
      }

      store.MissionsStore.updateOfcCategoryRewards(ofcTableCategory, rewardsData)
    }

  }, [table])

  useEffect(() => {
    if (isFetchedOfcTableCategory) {
      const data = Object.values(ofcRewardsStatus)
      if (data.length) {
        show(Object.values(ofcRewardsStatus))
      }
    }
  }, [ofcRewardsStatus, isFetchedOfcTableCategory])

  useEffect(() => {
    (async () => {
      if (table.pointValue) {
        const ofcTableCategory: string = await getOfcTableCategory(table.pointValue || 0)
        if (ofcTableCategory) {
          setOfcRewardVisible(true)
        }
        setIsFetchedOfcTableCategory(true)
      }
    })()

  }, [table.pointValue])

  if (!ofcRewardVisible || table.isFantasyHand || table.coinType === COIN_TYPE.PRACTICE) return null

  return (
    <>
      <Reanimated.View style={[styles.RewardsButton, buttonStyle]}>
        <CustomTouchableOpacity testID="game-table-ofc-rewards-button" style={styles.RewardsContainer} onPress={handleOpenOfcRules}>
          <CustomImage source={getImage('image_ofc_rewards')} style={styles.RewardImage} contentFit={'contain'} />
          <CircularProgress
            ref={circleRef}
            size={20}
            width={2}
            maxValue={100}
            initialValue={progress.current}
            style={styles.CircularProgress}
            tintColor={colors.palette.yellowF5E}
            backgroundColor={colors.palette.blue48}
            defaultDuration={0}
          />
        </CustomTouchableOpacity>
      </Reanimated.View>
      <Reanimated.View pointerEvents={'none'} style={[styles.RewardsTextContainer, textContainerStyle]}>
        <CustomText style={styles.RewardsText}>{rewardsText}</CustomText>
      </Reanimated.View>
    </>
  )
})

export const RewardsButtonOFC = observer((props: OFCRewardsButtonProps) => {
  const store = useStores()
  if (store.AppStaticConfigStore.ofcRewardsConfig?.ofcRewardsEnabled) {
    return (<RewardsButtonOFCComponent {...props}/>)
  }
  return null
})
