import React, { memo, useEffect, useRef } from 'react'
import { BadBeatCounterGameProps } from './bad-beat-counter-game.props'
import { View } from 'react-native'
import { RunMeterColors, RunMeterInnerProgressWidth, RunMeterNeedleWidth, styles } from './bad-beat-counter-game.styles'
import {
  AnimatedNumber,
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomTouchableOpacity,
  ReanimatedCustomImage,
} from '@components'
import { images } from '@utils'
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { InfoField } from '../info-field'
import { useStores } from '@models'
import { translate } from '@translate'

const TIMING_DURATION = 600

const RunMeterConfig = [
  { image: "image_run_meter_very_cold", label: "Ice Cold", key: "iceCold", color: RunMeterColors[0] },
  { image: "image_run_meter_cold", label: "Cold", key: "cold", color: RunMeterColors[1] },
  { image: "image_run_meter_neutral", label: "Neutral", key: "neutral", color: RunMeterColors[2] },
  { image: "image_run_meter_hot", label: "Hot", key: "hot", color: RunMeterColors[3] },
  { image: "image_run_meter_very_hot", label: "Fiery Hot", key: "fieryHot", color: RunMeterColors[4] }
]

const InitialRunMeterPosition = RunMeterInnerProgressWidth - RunMeterNeedleWidth
const RunMeterInputRange = [0.333, 1.667]
const RunMeterOutputRange = [0, InitialRunMeterPosition]

export const BadBeatCounterGame = memo((props: BadBeatCounterGameProps) => {

  const { badBeatSummaryData, setIsAnimShown, isAnimShown, onInfoIconPress } = props

  const store = useStores()
  const { badBeatGuide, runMeterGuide, gameHandsForRunScore = 10 } = store.AppStaticConfigStore.badBeatCounterConfig
  const runMeterMessage = runMeterGuide?.runMeterSubtitle ? String(runMeterGuide.runMeterSubtitle).replace("__HANDS_FOR_RUN_SCORE__", gameHandsForRunScore) : ''
  const runMeterHeader = translate('pokerTable.bbcRunMeterHeader')

  const bbGivenMessage = badBeatGuide?.bbGivenDescription || ''
  const bbGivenHeader = translate('pokerTable.bbcGivenHeader')

  const bbReceivedMessage = badBeatGuide?.bbReceivedDescription || ''
  const bbReceivedHeader = translate('pokerTable.bbcReceivedHeader')

  const bbShowdownMessage = badBeatGuide?.bbShowdownsDescription || ''
  const bbShowdownHeader = translate('pokerTable.bbcShowdownHandsHeader')

  const runMeterValue = useSharedValue(!isAnimShown ? 1 : badBeatSummaryData.runMeterValue)
  const runMeterScale = useSharedValue(0)

  const needleStyle = useAnimatedStyle(() => {
    const translateX = interpolate(runMeterValue.value, RunMeterInputRange, RunMeterOutputRange, Extrapolation.CLAMP)
    return {
      transform: [
        { translateY: runMeterScale.value },
        { translateX },
      ]
    }
  })

  const needlePositionStyle = useAnimatedStyle(() => {
    const translateX = interpolate(runMeterValue.value, RunMeterInputRange, RunMeterOutputRange, Extrapolation.CLAMP)
    return {
      transform: [{ translateX }]
    }
  })

  const animateNeedle = useRef(() => {
    runMeterScale.value = withRepeat(withTiming(-4, { duration: TIMING_DURATION }), -1, true)
  }).current

  const animateNeedlePosition = useRef((isAnimShown) => {
    if (!isAnimShown) {
      runMeterValue.value = withTiming(badBeatSummaryData.runMeterValue, { duration: TIMING_DURATION }, () => {
        runOnJS(setIsAnimShown)(true)
      })
    } else {
      runMeterValue.value = badBeatSummaryData.runMeterValue
    }
  }).current

  useEffect(() => {
    animateNeedlePosition(isAnimShown)
  }, [isAnimShown])

  useEffect(() => {
    animateNeedle()
  }, [])

  return (
    <View style={styles.StatisticContainer}>
      <View style={styles.BBImageContainer}>
        <CustomTouchableOpacity onPress={() => { onInfoIconPress('BBCGiven', true, { message: bbGivenMessage, header: bbGivenHeader }) }}>
          <CustomImageBackground source={images.image_bb_given} style={styles.BBImage}>
            <AnimatedNumber
              value={badBeatSummaryData.badBeatsGiven}
              numberStyle={{ ...styles.BBText, ...styles.BBTextGiven }}
              height={30}
              animateOnLoad={!isAnimShown}
            />
          </CustomImageBackground>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.ShowdownContainer} onPress={() => { onInfoIconPress('BBCShowdownHands', true, { message: bbShowdownMessage, header: bbShowdownHeader }) }}>
          <AnimatedNumber
            value={convertNumberToCommasKLC(badBeatSummaryData.showdownHands, true, false, true, false)}
            numberStyle={styles.CounterShowdownNumber}
            height={28}
            animateOnLoad={!isAnimShown}
          />
          <InfoField fieldName={'Showdowns'} />
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={() => { onInfoIconPress('BBCReceived', true, { message: bbReceivedMessage, header: bbReceivedHeader }) }}>
          <CustomImageBackground source={images.image_bb_received} style={styles.BBImage}>
            <AnimatedNumber
              value={badBeatSummaryData.badBeatsReceived}
              numberStyle={{ ...styles.BBText, ...styles.BBTextReceived }}
              height={30}
              animateOnLoad={!isAnimShown}
            />
          </CustomImageBackground>
        </CustomTouchableOpacity>
      </View>
      <CustomTouchableOpacity style={styles.RunMeterProgressContainer} hitSlop={styles.RunMeterProgressHitSLop} onPress={() => { onInfoIconPress('BBCRunMeter', true, { message: runMeterMessage, header: runMeterHeader }) }}>
        <InfoField fieldName={'Run Meter'} containerStyle={badBeatSummaryData.runMeterValue < 1 ? styles.RunMeterInfoLabelContainerRight : styles.RunMeterInfoLabelContainer} />
        <CustomLinearGradient colors={RunMeterColors} style={styles.RunMeterProgress} useAngle={true} angle={90} />
        <View style={styles.RunMeterNeedleContainer}>
          <ReanimatedCustomImage source={images.image_run_meter_needle} style={[styles.RunMeterNeedle, needleStyle]} />
          <Animated.View style={[styles.RunMeterBar, needlePositionStyle]}/>
         </View>
        <View style={styles.RunMeterImagesContainer}>
          {RunMeterConfig.map(item => (
            <View key={item.key}>
              <CustomImage source={images[item.image]} style={styles.RunMeterNeedleImage} />
              <CustomFastText style={[styles.RunMeterLabel, { color: item.color }]}>{item.label}</CustomFastText>
            </View>
          ))}
        </View>
      </CustomTouchableOpacity>
    </View>
  )
})
