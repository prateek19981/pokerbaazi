import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'

import { CustomFastImage, CustomImage, CustomLottieView, CustomTextInput } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors } from '@theme'
import { GameVariants } from '@constants'
import { useStores } from '@models'
import { Sentry } from '@services'

import { TableRankAndPaidPlaces } from '../../components/table-rank-paid-places/table-rank-paid-places'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, Easing } from 'react-native-reanimated'

import { BlockDetailsProps, BlockDetailsRef } from './block-details.props'
import { styles } from './block-details.style'
import downArrowLottie from './assets/down-arrow.json'
import { animateTiming } from '../../../../../screens/poker-tables/poker-table-view-new/blocks'

export const BlockDetails: React.FunctionComponent<any> = memo(forwardRef((props: BlockDetailsProps, ref: Ref<BlockDetailsRef>) => {
  const { table } = props

  const store = useStores()

  const gameNameRef = useRef(null)
  const gameInfoRef = useRef(null)
  const timerInfo = useRef(null)
  const rankAndPaidPlacesRef = useRef(null)
  const yourSeatImageRef = useRef(null)

  const rotateBackground = useSharedValue(0)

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

  const tutorialBackground = useAnimatedStyle(() => {
    const rotate = interpolate(rotateBackground.value, [0, 1], [0, 200])
    return {
      transform: [
        { rotate: `${rotate}deg` },
      ]
    }
  })

  const setData = useRef((data) => {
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

    const smallBlind = convertNumberToCommasKLC(gameSmallBlind, false, false, false, false)
    const bigBlind = convertNumberToCommasKLC(gameBigBlind, false, false, false, false)

    if (isTourney) {
      gameNameRef.current.setNativeProps({ text: `${gameName}` })
      gameInfoRef.current.setNativeProps({
        display: 'flex',
        text: `Blinds: ${smallBlind}/${bigBlind} ${anteAmount > 0 ? `(${anteAmount})` : ''}`
      })
      if (timerTournament) {
        timerInfo.current.setNativeProps({
          display: 'flex',
          text: `Time Remaining : ${timerTournamentRemainingMinutes} min, ${timerTournamentRemainingLevel === 0 ? 'No Level is Remaining' : `${timerTournamentRemainingLevel} level(s)`}`,
        })
      }
    } else {
      timerInfo.current.setNativeProps({ display: 'none' })
      gameInfoRef.current.setNativeProps({ display: 'none' })
      gameNameRef.current.setNativeProps({ text: `${GameVariants[gameId]} - ${smallBlind}/${bigBlind}${gameRitAllowed ? ' (RIT)' : ''}` })
    }
  }).current

  const showLeaderboardData = useRef(async () => {
    try {
      if (!table?.isTourney) {
        const { gameBigBlind } = table?.c?.gameState || {}
        const data = await store.LeaderboardStore.fetchTableLeaderBoardData(table?.gameId, gameBigBlind, true)
        rankAndPaidPlacesRef.current?.showLeaderboardData(data)
      }
    } catch (err) {
      Sentry.error(`Fetch table leaderboard data ${err})}`)
    }
  }).current

  const toggleYourSeatImage = useRef((params) => {
    yourSeatImageRef?.current?.setNativeProps({ display: params.show ? 'flex' : 'none' })
  }).current

  const rotate = useRef(async(animate = true) => {
    const duration = 10000

    rotateBackground.value = 0

    await animateTiming(rotateBackground, 1, animate && { duration, easing: Easing.linear })
  }).current

  useImperativeHandle(ref, () => ({ setData, showLeaderboardData, toggleYourSeatImage, rotate }))

  return (
      <View style={styles.Container}>
        <CustomTextInput
          ref={gameNameRef}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
        <CustomTextInput
          ref={gameInfoRef}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
        <TableRankAndPaidPlaces ref={rankAndPaidPlacesRef} table={table}/>
        <CustomTextInput
          ref={timerInfo}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
        {table?.isTutorial ? (
          <View ref={yourSeatImageRef} style={styles.YourSeatContainer}>
            <CustomLottieView style={styles.downArrowLottie} source={downArrowLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
            <CustomImage source={images['image_your_seat']} style={styles.YourSeatImage} resizeMode={'contain'} />
            <Animated.View style={[styles.BackgroundContainer, tutorialBackground]}>
              <CustomFastImage style={styles.TutorialSeatBackground} resizeMode={'contain'} source={images['image-tutorial-seat-background']} />
          </Animated.View>
          </View>
        ) : null}
      </View>
  )
}
))
