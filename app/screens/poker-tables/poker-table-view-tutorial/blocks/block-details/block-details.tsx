import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, Easing } from 'react-native-reanimated'

import { CustomImage, CustomLottieView } from '@components'
import { images, animateTiming } from '@utils'
import { ErrorHandler } from '@services'

import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { DURATION_TYPE } from '../../../poker-table-view-tutorial/poker-table-view-tutorial.config'
import downArrowLottie from './assets/down-arrow.json'

import { styles } from './block-details.style'

export interface BlockDetailsRef {
  setData: (data: ObjectType, animate?: boolean) => Promise<void>
  showLeaderboardData: (params: ObjectType) => Promise<void>
}

export interface BlockDetailsProps {
  duration: DURATION_TYPE
  ref?: Ref<BlockDetailsRef>
  table: PokerTableView | PokerTableViewNew
  blocksNotInitialized: Animated.SharedValue<boolean>
}

export const BlockDetails: React.FunctionComponent<BlockDetailsProps> = forwardRef((props, ref) => {
  const { duration: DURATION, table } = props

  const gameInfoProgress = useSharedValue(0, true)
  const timerInfoProgress = useSharedValue(0, true)
  const gameInfoBoolRef = useRef(false)
  const timerInfoBoolRef = useRef(false)

  const rotateBackground = useSharedValue(0, true)

  const yourSeatImageRef = useRef(null)
  const rankAndPaidPlacesRef = useRef(null)
  const details = useRef({
    gameName: '',
    gameSmallBlind: 0,
    gameBigBlind: 0,
    anteAmount: 0,
    gameRitAllowed: false,
    isTourney: false,
    timerTournament: false,
    timerTournamentRemainingMinutes: 0,
    timerTournamentRemainingLevel: 0,
    gameId: 1,
  })

  const toggleYourSeatImage = useRef((params) => {
    yourSeatImageRef?.current?.setNativeProps({ display: params.show ? 'flex' : 'none' })
  }).current

  const tutorialBackground = useAnimatedStyle(() => {
    const rotate = interpolate(rotateBackground.value, [0, 1], [0, 200])
    return {
      transform: [{ rotate: `${rotate}deg` }],
    }
  })

  useImperativeHandle(ref, () => ({
    setData: async (data, animate = true) => {
      details.current = { ...details.current, ...data }
      const promises = []

      if (timerInfoBoolRef.current) {
        promises.push(
          animateTiming(timerInfoProgress, 0, animate && { duration: DURATION.DETAILS_HIDE }, () => {
            timerInfoBoolRef.current = false
          }),
        )
      }

      if (gameInfoBoolRef.current) {
        promises.push(
          animateTiming(gameInfoProgress, 0, animate && { duration: DURATION.DETAILS_HIDE }, () => {
            gameInfoBoolRef.current = false
          }),
        )
      }
      await Promise.all(promises)
    },

    showLeaderboardData: async (eventData) => {
      try {
        if (!table?.isTourney && Object.keys(eventData).length > 0 && !table?.isPracticeTable) {
          const { userRank, paidPlaces, promotionName } = eventData
          rankAndPaidPlacesRef.current?.showLeaderboardData({ userRank, paidPlaces, promotionName })
        }
      } catch (err) {
        ErrorHandler.log(`Fetch table leaderboard data ${err})}`)
      }
    },
    rotate: async (animate = true): Promise<void> => {
      const duration = 10000

      rotateBackground.value = 0

      await animateTiming(rotateBackground, 1, animate && { duration, easing: Easing.linear })
    },

    toggleYourSeatImage,
  }))

  return (
    <View style={styles.Container}>
      <View ref={yourSeatImageRef} style={styles.YourSeatContainer}>
        <CustomLottieView style={styles.downArrowLottie} source={downArrowLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
        <CustomImage source={images['image_your_seat']} style={styles.YourSeatImage} resizeMode={'contain'} />
        <Animated.View style={[styles.BackgroundContainer, tutorialBackground]}>
          <CustomImage style={styles.TutorialSeatBackground} resizeMode={'contain'} source={images['image-tutorial-seat-background']} />
        </Animated.View>
      </View>
    </View>
  )
})
