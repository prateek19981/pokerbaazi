import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { Platform, TextInput, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, useAnimatedProps, interpolate, Easing } from 'react-native-reanimated'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors } from '@theme'
import { styles } from './block-details.style'
import { GameVariants } from '@constants'
import { TableRankAndPaidPlaces } from '../../components/table-rank-paid-places/table-rank-paid-places'
import { useStores } from '@models'
import { animateTiming } from '../common/common'
import { CustomFastImage, CustomImage, CustomLottieView } from '@components'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import downArrowLottie from './assets/down-arrow.json'
import { Sentry } from '@services'

export interface BlockDetailsRef {
  setData: (data: ObjectType, animate?: boolean) => Promise<void>
  // handleLeaderboardData: (params: ObjectType) => Promise<void>
  showHandleLeaderboardData: (params: ObjectType) => Promise<void>
}

export interface BlockDetailsProps {
  duration: DURATION_TYPE
  ref?: Ref<BlockDetailsRef>
  table: PokerTableView | PokerTableViewNew
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockDetails: React.FunctionComponent<BlockDetailsProps> = forwardRef((props, ref) => {
  const { duration: DURATION, table } = props

  const store = useStores()

  const gameInfoProgress = useSharedValue(0)
  const timerInfoProgress = useSharedValue(0)
  const gameNameValue = useSharedValue<string>(null)
  const gameInfoValue = useSharedValue<string>(null)
  const timerInfoValue = useSharedValue<string>(null)
  const rotateBackground = useSharedValue(0)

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

  const gameNameProps = useAnimatedProps(() => {
    return {
      text: `${gameNameValue.value}`
    } as any
  }, [])

  const gameInfoProps = useAnimatedProps(() => {
    return {
      text: `${gameInfoValue.value}`
    } as any
  }, [])

  const timerInfoProps = useAnimatedProps(() => {
    return {
      text: `${timerInfoValue.value}`
    } as any
  }, [])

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
        gameNameValue.value = `${gameName}`
        gameInfoValue.value = `Blinds: ${smallBlind}/${bigBlind} ${anteAmount > 0 ? `(${anteAmount})` : ''}`

        if (gameInfoProgress.value === 0) {
          promises.push(
            animateTiming(gameInfoProgress, 1, animate && { duration: DURATION.DETAILS_SHOW }),
          )
        }
        if (timerTournament) {
          timerInfoValue.value = `Time Remaining : ${timerTournamentRemainingMinutes} min, ${timerTournamentRemainingLevel === 0 ? 'No Level is Remaining' : `${timerTournamentRemainingLevel} level(s)`}`
          if (gameInfoProgress.value === 0) {
            promises.push(
              animateTiming(timerInfoProgress, 1, animate && { duration: DURATION.DETAILS_SHOW }),
            )
          }
        }
      } else {
        gameNameValue.value = `${GameVariants[gameId]} - ${smallBlind}/${bigBlind}${gameRitAllowed ? ' (RIT)' : ''}`

        if (timerInfoProgress.value === 1) {
          promises.push(
            animateTiming(timerInfoProgress, 0, animate && { duration: DURATION.DETAILS_HIDE }),
          )
        }

        if (gameInfoProgress.value === 1) {
          promises.push(
            animateTiming(gameInfoProgress, 0, animate && { duration: DURATION.DETAILS_HIDE }),
          )
        }
      }
      await Promise.all(promises)
    },

    showHandleLeaderboardData: async () => {
      try {
        if (!table?.isTourney) {
          const { gameBigBlind } = table?.c?.gameState || {}
          const data = await store.LeaderboardStore.fetchTableLeaderBoardData(table?.gameId, gameBigBlind, true)
          rankAndPaidPlacesRef.current?.showLeaderboardData(data)
        }
      } catch (err) {
        Sentry.error(`Fetch table leaderboard data ${err})}`)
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
            <CustomFastImage
              style={styles.TutorialSeatBackground}
              resizeMode={'contain'}
              source={images['image-tutorial-seat-background']}
            />
          </Animated.View>
        </View>
      ) : (
        <>
          <AnimatedTextInput
            animatedProps={gameNameProps}
            editable={false}
            underlineColorAndroid={colors.palette.transparent}
            style={styles.TableName}
          />
          <AnimatedTextInput
            animatedProps={gameInfoProps}
            editable={false}
            underlineColorAndroid={colors.palette.transparent}
            style={[styles.TableName, gameInfoStyle]}
          />
          <TableRankAndPaidPlaces ref={rankAndPaidPlacesRef} table={table} />
          <AnimatedTextInput
            animatedProps={timerInfoProps}
            editable={false}
            underlineColorAndroid={colors.palette.transparent}
            style={[styles.TableName, timerInfoStyle]}
          />
        </>
      )}
    </View>
  )
})
