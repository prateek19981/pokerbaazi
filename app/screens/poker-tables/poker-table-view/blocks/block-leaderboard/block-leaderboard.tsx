import React, { forwardRef, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomImage, CustomLottieView, CustomLottieViewRef, CustomText } from '@components'
import { animateTiming, delay, Device, images, Logger } from '@utils'
import { PokerTableType, useStores } from '@models'
import { Lotties } from '@assets'

import { PlayerPoints } from '../../import/use-game-points'
import { ILeaderboardWinnersRef, LeaderboardWinners } from './components/leaderboard-winners/leaderboard-winners'

import { HIDDEN_CONTAINER, styles } from './block-leaderboard.style'

export interface BlockLeaderboardRef {
  showWinnerAnimation: (winnerData: any) => void
}

export interface BlockLeaderboardProps {
  ref?: Ref<BlockLeaderboardRef>
  points: PlayerPoints
  table: PokerTableType
}

const DEFAULT_WINNERS_DATA = { totalPoolPrize: 0, winnersList: [] }

export const BlockLeaderboard = forwardRef((props: BlockLeaderboardProps, ref: Ref<BlockLeaderboardRef>) => {
  const { points, table } = props
  const store = useStores()
  const [showPrizePoolLottie, setShowPrizePoolLottie] = useState(false)
  const [showLeaderboardWinnerLottie, setShowLeaderboardWinnerLottiee] = useState(false)
  const [winnersData, setWinnersData] = useState(DEFAULT_WINNERS_DATA)
  const [currentRank, setCurrentRank] = useState(0)
  const [paidPlaces, setPaidPlaces] = useState(0)

  const lottieRef = useRef<CustomLottieViewRef>(null)
  const leaderboardWinnersRef = useRef<ILeaderboardWinnersRef>(null)
  const animationStarted = useRef(false)

  const winnerBackground = useSharedValue(0, true)
  const emptyCircle = useSharedValue(0, true)
  const rank = useSharedValue(0, true)
  const prizePoolText = useSharedValue(0, true)
  const winnerFormerText = useSharedValue(0, true)
  const winnerLatterText = useSharedValue(0, true)
  const leaderboardIcon = useSharedValue(0, true)
  const containerOpacity = useSharedValue(0, true)

  const animatedWinnerBackgroundContainer = useAnimatedStyle(() => {
    return {
      ...styles.WinnerBackgroundContainer,
      opacity: interpolate(containerOpacity.value, [0, 1], [0, 1])
    }
  })

  const animatedWinnerBackground = useAnimatedStyle(() => {
    return {
      ...styles.WinnerBackground,
      transform: [
        { scaleX: interpolate(winnerBackground.value, [0, 1], [0.6, 1]) },
        { scaleY: interpolate(winnerBackground.value, [0, 1], [0.3, 1]) }
      ],
      opacity: interpolate(winnerBackground.value, [0, 0.2, 1], [0, 0.7, 1])
    }
  })

  const animatedEmptyCircle = useAnimatedStyle(() => {
    return {
      ...styles.EmptyCircleContainer,
      transform: [
        { translateY: interpolate(emptyCircle.value, [0, 1], [0, -115 * Device.tableScale]) },
        { scale: interpolate(emptyCircle.value, [0, 1], [0, 1]) }
      ],
      opacity: interpolate(emptyCircle.value, [0, 0.1, 1], [0, 1, 1])
    }
  })

  const animatedRank = useAnimatedStyle(() => {
    const rotateX = interpolate(rank.value, [0, 1], [20, 0])
    const rotateY = interpolate(rank.value, [0, 1], [-30, 0])
    const rotateZ = interpolate(rank.value, [0, 1], [-40, 0])

    return {
      ...styles.RankImageContainer,
      transform: [
        { rotateX: `${rotateX}deg` },
        { rotateY: `${rotateY}deg` },
        { rotateZ: `${rotateZ}deg` },
        {
          translateX: interpolate(
            rank.value,
            [0, 0.3, 0.65, 1],
            [0 * Device.tableScale, 11 * Device.tableScale, 11 * Device.tableScale, 0 * Device.tableScale]
          )
        },
        { translateY: interpolate(rank.value, [0, 1], [0, currentRank > 3 ? -62 * Device.tableScale : -70 * Device.tableScale]) },
        { scale: interpolate(rank.value, [0, 0.1, 1], [0, 0.4, currentRank > 3 ? 0.4 : 1]) }
      ],
      opacity: interpolate(rank.value, [0, 0.1, 1], [0, 1, 1])
    }
  }, [currentRank])

  const animatedWinnerFormerText = useAnimatedStyle(() => {
    return {
      ...styles.WinnerTextContainer,
      transform: [{ scale: interpolate(winnerFormerText.value, [0, 1], [0, 1]) }],
      opacity: winnerFormerText.value
    }
  })

  const animatedWinnerLatterText = useAnimatedStyle(() => {
    return {
      ...styles.WinnerTextContainer,
      transform: [{ scale: interpolate(winnerLatterText.value, [0, 1], [0, 1]) }],
      opacity: winnerLatterText.value
    }
  })

  const animatedLeaderBoardIcon = useAnimatedStyle(() => {
    return {
      ...styles.LeaderboardIconContainer,
      transform: [{ translateY: interpolate(leaderboardIcon.value, [0, 1], [0, -HIDDEN_CONTAINER]) }]
    }
  })

  const animatedPrizePool = useAnimatedStyle(() => {
    return {
      opacity: prizePoolText.value
    }
  })

  const getCurrentRankImage = (rank: number) => {
    switch (rank) {
      case 1:
        return {
          podiumImageName: 'image_table_leaderboard_icon_golden',
          rankImageName: 'leaderboard_rank_1',
          emptyContainerImageName: 'leaderboard_winner_empty_golden',
          containerBackgroundImage: 'leaderboard_winner_bg_rank_1'
        }
      case 2:
        return {
          podiumImageName: 'image_table_leaderboard_icon_silver',
          rankImageName: 'leaderboard_rank_2',
          emptyContainerImageName: 'leaderboard_winner_empty_silver',
          containerBackgroundImage: 'leaderboard_winner_bg_rank_2'
        }
      case 3:
        return {
          podiumImageName: 'image_table_leaderboard_icon_bronze',
          rankImageName: 'leaderboard_rank_3',
          emptyContainerImageName: 'leaderboard_winner_empty_bronze',
          containerBackgroundImage: 'leaderboard_winner_bg_rank_3'
        }
      default:
        return {
          podiumImageName: 'image_table_leaderboard_icon_golden',
          rankImageName: 'image_table_leaderboard_star',
          emptyContainerImageName: 'leaderboard_winner_empty_golden',
          containerBackgroundImage: 'leaderboard_winner_bg_rank_4'
        }
    }
  }

  const getWinnersData = (winnersList: any) => {
    const { userSeats } = table.c?.gameState || {}
    const winners: any[] = []

    for (const user of userSeats) {
      const winner: any = winnersList[user.userId]
      // p stands for prize in winners list, Used p to avoid large data issue on Pusher
      if (winner?.p) winners.push({ seatId: user.seatId, prize: winner.p, userId: user.userId })
    }
    return winners
  }

  const showAnimation = async (currentRank: number, winnerData: any) => {
    Logger.log(`BlockLeaderboard::showAnimation - animationStarted : ${animationStarted.current}`)

    if (animationStarted.current) return
    animationStarted.current = true

    const { winners_list: winnersList, paid_places: paidPlaces } = winnerData

    // Get all winner seatIds that are currently on table
    const winnersData = getWinnersData(winnersList)

    const runUserWinnerAnimation = !!currentRank && !!paidPlaces && currentRank <= 1.2 * paidPlaces

    winnerBackground.value = 0
    emptyCircle.value = 0
    rank.value = 0
    winnerFormerText.value = 0
    winnerLatterText.value = 0
    prizePoolText.value = 0
    leaderboardIcon.value = 0
    containerOpacity.value = 0

    // Prize Pool Animation
    await delay(500)
    lottieRef?.current?.play()
    await delay(300)
    animateTiming(prizePoolText, 1, { duration: 300 })
    animateTiming(prizePoolText, 0, { duration: 300, delay: 1300 })
    await delay(2050)
    leaderboardWinnersRef.current?.setWinnersData(winnersData || [])
    await delay(50)
    lottieRef?.current?.reset()

    if (table.c?.gameState?.userSeated && runUserWinnerAnimation) {
      // Winner Animation
      animateTiming(containerOpacity, 1, { duration: 200, delay: 300 })
      animateTiming(winnerBackground, 1, { duration: 300, delay: 200 })
      animateTiming(emptyCircle, 1, { duration: 300, delay: 300 })
      animateTiming(rank, 1, { duration: 230, delay: 420 })
      animateTiming(winnerFormerText, 1, { duration: 300, delay: 400 })
      await animateTiming(leaderboardIcon, 1, { duration: 450, delay: 480 })
      animateTiming(containerOpacity, 0, { duration: 300, delay: 3200 })
      await animateTiming(winnerFormerText, 0, { duration: 100, delay: 1200 })
      await animateTiming(winnerLatterText, 1, { duration: 200 })
      await delay(1900)
      leaderboardWinnersRef.current?.setWinnersData([])
    } else {
      await delay(2500)
      leaderboardWinnersRef.current?.setWinnersData([])
    }

    setShowLeaderboardWinnerLottiee(false)
    setShowPrizePoolLottie(false)
    table.setLbWinnerData(null)
    animationStarted.current = false
  }

  const { titlePrimary, subTitlePrimary} = useMemo(()=>{
    if (currentRank > paidPlaces && currentRank <= paidPlaces + 0.2 * paidPlaces) {
      return { titlePrimary: 'Well Played', subTitlePrimary: `Rank ${currentRank}` }
    }
    return { titlePrimary: 'Congratulations', subTitlePrimary: `Rank ${currentRank}` }
  }, [currentRank, paidPlaces])


  const { titleSecondary, subTitleSecondary} = useMemo(()=>{
    const currentUser = winnersData.winnersList[store.AuthStore.userId]

    if (currentRank > paidPlaces && currentRank <= paidPlaces + 0.2 * paidPlaces) {
      return { titleSecondary: 'Keep', subTitleSecondary: `Grinding` }
    }
    if (currentUser) {
      // p stands for prize in winners list, Used p to avoid large data issue on Pusher
      return { titleSecondary: 'You Won', subTitleSecondary: `₹${currentUser.p}` }
    }
    return { titleSecondary: 'You Won', subTitleSecondary: '' }

  }, [currentRank, paidPlaces])

  const showWinnerAnimation = (winnerData) => {
    Logger.log(`BlockLeaderboard::showWinnerAnimation - winnerData : ${JSON.stringify(winnerData)}`)
    if (Object.keys(winnerData).length) {
      const { total_prize_pool: totalPoolPrize, winners_list: winnersList, paid_places: paidPlaces } = winnerData
      setShowPrizePoolLottie(true)
      setShowLeaderboardWinnerLottiee(true)
      // r stands for rank in winners list, Used r to avoid large data issue on Pusher
      const userRank = winnersList[store.AuthStore.userId]?.r || 0

      setWinnersData({ totalPoolPrize, winnersList })
      setCurrentRank(userRank)
      setPaidPlaces(paidPlaces)

      showAnimation(userRank, winnerData)
    }
  }

  useImperativeHandle(ref, () => ({ showWinnerAnimation }))

  if (!table.isLeaderboardEnabled) return null

  return (
    <>
      {showPrizePoolLottie ? (
        <View style={styles.PrizePoolContainer} pointerEvents={'none'}>
          <LeaderboardWinners ref={leaderboardWinnersRef} points={points} />
          <CustomLottieView ref={lottieRef} style={styles.PrizePoolLottie} source={Lotties.LeaderboardPrizePool} autoPlay={false} />
          <Animated.View style={animatedPrizePool}>
            <CustomText style={styles.PrizePoolText}>₹ {winnersData.totalPoolPrize}</CustomText>
          </Animated.View>
        </View>
      ) : null}

      {showLeaderboardWinnerLottie ? (
        <Animated.View style={animatedWinnerBackgroundContainer} pointerEvents={'none'}>
          <CustomLottieView style={styles.LottieStyle} source={Lotties.WinnerNew} loop={false} autoPlay={true} />
          <Animated.View style={animatedWinnerBackground}>
            <CustomImage source={images[getCurrentRankImage(currentRank).containerBackgroundImage]} style={styles.WinnerBackground} resizeMode={'contain'}/>
          </Animated.View>
          <Animated.View style={animatedRank}>
            <CustomImage source={images[getCurrentRankImage(currentRank).rankImageName]} style={styles.InitialRankSize} />
          </Animated.View>
          <Animated.View style={animatedEmptyCircle}>
            <CustomImage source={images[getCurrentRankImage(currentRank).emptyContainerImageName]} style={styles.InitialRankBackgroundSize} resizeMode={'contain'} />
          </Animated.View>
          <Animated.View style={animatedWinnerFormerText}>
            <CustomText style={styles.WinnerText}>{titlePrimary}</CustomText>
            <CustomText style={styles.WinnerSubText}>{subTitlePrimary}</CustomText>
          </Animated.View>
          <Animated.View style={animatedWinnerLatterText}>
            <CustomText style={styles.WinnerText}>{titleSecondary}</CustomText>
            <CustomText style={styles.WinnerSubText}>{subTitleSecondary}</CustomText>
          </Animated.View>
          <View style={styles.HiddenContainer}>
            <Animated.View style={animatedLeaderBoardIcon}>
              <CustomImage
                source={images[getCurrentRankImage(currentRank).podiumImageName]}
                style={styles.LeaderboardIcon}
                resizeMode={'contain'}
              />
            </Animated.View>
          </View>
        </Animated.View>
      ) : null}
    </>
  )
})
