import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { TextInput, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, Easing } from 'react-native-reanimated'

import { CustomImage, CustomLottieView } from '@components'
import { convertNumberToCommasKLC, images, animateTiming } from '@utils'
import { colors } from '@theme'
import { GameVariants } from '@constants'
import { Sentry } from '@services'

import { TableRankAndPaidPlaces } from '../../components/table-rank-paid-places/table-rank-paid-places'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { DURATION_TYPE } from '../../poker-table-view.config'
import downArrowLottie from './assets/down-arrow.json'

import { styles } from './block-details.style'
import { Device } from '@baazi-games/rn-utils-device'

export interface BlockDetailsRef {
  setData: (data: ObjectType, animate?: boolean) => Promise<void>
  // handleLeaderboardData: (params: ObjectType) => Promise<void>
  showLeaderboardData: (params: ObjectType) => Promise<void>
}

export interface BlockDetailsProps {
  duration: DURATION_TYPE
  ref?: Ref<BlockDetailsRef>
  table: PokerTableView | PokerTableViewNew
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockDetails: React.FunctionComponent<BlockDetailsProps> = forwardRef((props, ref) => {
  const { duration: DURATION, table } = props

  const gameInfoProgress = useSharedValue(0, true)
  const timerInfoProgress = useSharedValue(0, true)
  const gameInfoBoolRef = useRef(false)
  const timerInfoBoolRef = useRef(false)
  const serverNameRef = useRef(null)

  const gameNameRef = useRef(null)
  const gameInfoRef = useRef(null)
  const timerInfoRef = useRef(null)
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

  const gameInfoStyle = useAnimatedStyle(() => {
    return { opacity: gameInfoProgress.value }
  })

  const timerInfoStyle = useAnimatedStyle(() => {
    return { opacity: timerInfoProgress.value }
  })

  const toggleYourSeatImage = useRef((params) => {
    yourSeatImageRef?.current?.setNativeProps({ display: params.show ? 'flex' : 'none' })
  }).current

  const tutorialBackground = useAnimatedStyle(() => {
    const rotate = interpolate(rotateBackground.value, [0, 1], [0, 200])
    return {
      transform: [
        { rotate: `${rotate}deg` },
      ]
    }
  })

  useImperativeHandle(ref, () => ({
    setData: async (data, animate = true) => {
      details.current = { ...details.current, ...data }
      const {
        gameName,
        gameSmallBlind,
        gameBigBlind,
        anteAmount,
        gameRitAllowed,
        isTourney,
        gameId,
        timerTournamentRemainingMinutes,
        timerTournamentRemainingLevel,
        timerTournament,
      } = details.current
      const promises = []
      const smallBlind = convertNumberToCommasKLC(gameSmallBlind, false, false, false, false)
      const bigBlind = convertNumberToCommasKLC(gameBigBlind, false, false, false, false)

      if (isTourney) {

        gameNameRef?.current?.setNativeProps({ text: `${gameName}` })
        gameInfoRef?.current?.setNativeProps({ text: `Blinds: ${smallBlind}/${bigBlind} ${anteAmount > 0 ? `(${anteAmount})` : ''}` })
        if (!gameInfoBoolRef.current) {
          promises.push(
            animateTiming(gameInfoProgress, 1, animate && { duration: DURATION.DETAILS_SHOW }, () => {
              gameInfoBoolRef.current = true
            }),
          )
        }
        if (timerTournament) {
          timerInfoRef?.current?.setNativeProps({ text: `Time Remaining : ${timerTournamentRemainingMinutes} min, ${timerTournamentRemainingLevel === 0 ? 'No Level is Remaining' : `${timerTournamentRemainingLevel} level(s)`}` })
          if (!gameInfoBoolRef.current) {
            promises.push(
              animateTiming(timerInfoProgress, 1, animate && { duration: DURATION.DETAILS_SHOW }, () => {
                timerInfoBoolRef.current = true
              }),
            )
          }
        }
      } else {
        const text = `${GameVariants[gameId]} - ${smallBlind}/${bigBlind}${gameRitAllowed ? ' (RIT)' : ''}`
        gameNameRef?.current?.setNativeProps({ text: `${text}` })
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
      }
      await Promise.all(promises)
    },

    setServerName: (serverName:string) => {
      if (typeof serverName === 'string') {
        serverNameRef?.current?.setNativeProps({ text: serverName })
      }
    },

    showLeaderboardData: async (eventData) => {
      try {
        if (!table?.isTourney && Object.keys(eventData).length > 0 && !table.c?.gameState?.isPracticeGame) {
          const { userRank, paidPlaces, promotionName } = eventData
          rankAndPaidPlacesRef.current?.showLeaderboardData({ userRank, paidPlaces, promotionName })
        }
      } catch (err) {
        Sentry.log(`Fetch table leaderboard data ${err})}`)
      }
    },
    rotate: async (animate = true): Promise<void> => {
      const duration = 10000

      rotateBackground.value = 0

      await animateTiming(rotateBackground, 1, animate && { duration, easing: Easing.linear })
    },

    toggleYourSeatImage
  }))

  return (
    <View style={styles.Container}>
      {table?.isTutorial ? (
        <View ref={yourSeatImageRef} style={styles.YourSeatContainer}>
          <CustomLottieView style={styles.downArrowLottie} source={downArrowLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
          <CustomImage source={images['image_your_seat']} style={styles.YourSeatImage} resizeMode={'contain'} />
          <Animated.View style={[styles.BackgroundContainer, tutorialBackground]}>
            <CustomImage
              style={styles.TutorialSeatBackground}
              resizeMode={'contain'}
              source={images['image-tutorial-seat-background']}
            />
          </Animated.View>
        </View>
      ) : (
        <>
          <AnimatedTextInput
            ref={gameNameRef}
            editable={false}
            underlineColorAndroid={colors.palette.transparent}
            style={styles.TableName}
          />
          <AnimatedTextInput
            ref={gameInfoRef}
            editable={false}
            underlineColorAndroid={colors.palette.transparent}
            style={[styles.TableName, gameInfoStyle]}
          />
          {!Device.isRelease && table?.newGameEngine &&
            <AnimatedTextInput
              ref={serverNameRef}
              editable={false}
              underlineColorAndroid={colors.palette.transparent}
              style={styles.TableName}
            />
          }
          <TableRankAndPaidPlaces ref={rankAndPaidPlacesRef} table={table} />
          <AnimatedTextInput
            ref={timerInfoRef}
            editable={false}
            underlineColorAndroid={colors.palette.transparent}
            style={[styles.TableName, timerInfoStyle]}
          />
        </>
      )}
    </View>
  )
})
