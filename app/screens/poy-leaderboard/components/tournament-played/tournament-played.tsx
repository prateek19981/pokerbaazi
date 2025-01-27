import { getImage, Lotties } from '@assets'
import { CustomLinearGradient, CustomLottieView, CustomLottieViewRef, CustomText, CustomView } from '@components'

import { useTheme } from '@theme'
import React, { Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ImageBackground } from 'react-native'
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { TournamentPlayedCircularProgress } from '../tournament-played-circular-progress/tournament-played-circular-progress.tsx'
import { makeStyles } from './tournament-played.styles'

export interface IPoyTournamentRef {
  updateIsPlayLottie: (stats: boolean) => void
}

export interface SkillScoreDataResponse {
  userId: number
  username: string
  location: string
  img: string
  skillScore: number
  skillScoreRank: number
  tournamentPlayed: number
  tPlayedPercentile: number
  ftCountPercentile: number
  rank1Percentile: number
  penalizeRoiPercentile: number
  penalizeItmPercentile: number
  totalAmountWonPercentile: number
  biggestAmountWonPercentile: number
  rankJump: number
  scoreJump: number
}
export interface TournamentPlayedProps {
  poyTournamentCountRef: Ref<IPoyTournamentRef>
  title: string
  user3DayData: SkillScoreDataResponse
  unlockPoints: string
  unlockPointsTitle: string
  tournamentRequired?: number
  timesToShow120tournamentAnimation?: number
  message1: string
  message2: string
  completeMessage1: string
  completeMessage2: string
  setTournamentPlayedLayout: FunctionType
  updateTournamentCompletedWidgetViewCount: FunctionType
  tournamentCompletedWidgetViewCount: number
}

export const TournamentPlayed: React.FC<TournamentPlayedProps> = (props) => {
  const {
    poyTournamentCountRef,
    title,
    user3DayData,
    unlockPoints,
    unlockPointsTitle,
    tournamentRequired = 120,
    timesToShow120tournamentAnimation = 2,
    message1,
    message2,
    completeMessage1,
    completeMessage2,
    setTournamentPlayedLayout,
    updateTournamentCompletedWidgetViewCount,
    tournamentCompletedWidgetViewCount
  } = props
  const tournamentPlayed = user3DayData.tournamentPlayed || 0
  const [tournamentPlayedCount, setTournamentPlayedCount] = useState(tournamentPlayed < tournamentRequired ? tournamentPlayed : 0)
  const [is120TournamentPlayed, setIs120TournamentPlayed] = useState(false)
  const lottieRef = useRef<CustomLottieViewRef>(null)
  const [isPlayLottie, setIsPlayLottie] = useState(false)
  const opacity = useSharedValue(1) // Initially fully visible
  const translateY = useSharedValue(-10) // Initially hidden above the screen

  useImperativeHandle(poyTournamentCountRef, () => ({
    updateIsPlayLottie: (value: boolean) => {
      setIsPlayLottie(value)
    }
  }))

  const updateAnimationViewCount = (): void => {
    updateTournamentCompletedWidgetViewCount((tournamentCompletedWidgetViewCount || 0) + 1)
  }
  const afterLottiPlay = (): void => {
    // After opacity reaches 0, reset translateY and opacity values
    translateY.value = 40
    opacity.value = 0
    // Animate the element appearing from the top with opacity back to 1
    translateY.value = withTiming(-10, { duration: 500 })
    opacity.value = withTiming(1, { duration: 500 })
  }
  const playLottie = (): void => {
    setTournamentPlayedCount(user3DayData.tournamentPlayed)
    setTimeout(() => {
      lottieRef?.current?.play()
      setIs120TournamentPlayed(true)
      updateAnimationViewCount()
    }, 600)
  }

  useEffect(() => {
    if (
      (!isPlayLottie && tournamentPlayed < tournamentRequired) ||
      tournamentCompletedWidgetViewCount >= timesToShow120tournamentAnimation
    ) {
      setTournamentPlayedCount(user3DayData.tournamentPlayed)
      if (tournamentPlayed >= tournamentRequired) {
        setIs120TournamentPlayed(true)
      }
    }
  }, [isPlayLottie, user3DayData])

  useEffect(() => {
    if (isPlayLottie && !is120TournamentPlayed && tournamentPlayed >= tournamentRequired) {
      // Animate opacity from 1 to 0 over 1 second
      opacity.value = withTiming(
        0,
        {
          duration: 500
        },
        () => {
          'worklet'
          runOnJS(playLottie)()
        }
      )
    }
  }, [isPlayLottie, lottieRef?.current, user3DayData])

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    bottom: translateY.value
  }))
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const onLayout = useCallback((event) => setTournamentPlayedLayout(event.nativeEvent.layout), [setTournamentPlayedLayout])
  return (
    <>
      <CustomView style={styles.TournamentPlayedContainer} onLayout={onLayout}>
        <CustomLinearGradient colors={['#208EF73D', '#FFFFFF00']} angle={180} style={styles.TournamentGradient}>
          <CustomText style={styles.TitleText}>{title}</CustomText>
          <TournamentPlayedCircularProgress
            value={tournamentPlayedCount}
            unlockPoints={unlockPoints}
            unlockPointsTitle={unlockPointsTitle}
            progressValueDenominator={tournamentRequired}
            is120TournamentPlayed={is120TournamentPlayed}
          />

          <Animated.View style={[styles.MessageBoxView, animatedStyle]}>
            <ImageBackground resizeMode={'contain'} source={getImage('poy_leaderboard_message_bg')} style={styles.MessageBox}>
              {is120TournamentPlayed ? (
                <CustomView style={styles.MessageTextBox}>
                  <CustomText style={styles.MessageTextMedium}>
                    {completeMessage1}
                    <CustomText style={styles.MessageText}>{completeMessage2}</CustomText>
                  </CustomText>
                </CustomView>
              ) : (
                <CustomView style={styles.MessageTextBox}>
                  <CustomText style={styles.MessageText}>{message1}</CustomText>
                  <CustomText style={styles.MessageTextMedium}>{message2}</CustomText>
                </CustomView>
              )}
            </ImageBackground>
          </Animated.View>
        </CustomLinearGradient>
      </CustomView>
      <CustomView style={styles.CustomLottieView}>
        <CustomLottieView
          ref={lottieRef}
          source={Lotties.PoyConfetti}
          autoPlay={false}
          loop={false}
          resizeMode={'cover'}
          style={styles.CustomLottie}
          onAnimationFinish={afterLottiPlay}
        />
      </CustomView>
    </>
  )
}
