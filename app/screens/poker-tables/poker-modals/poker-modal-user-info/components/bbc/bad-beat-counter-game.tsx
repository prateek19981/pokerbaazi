import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react'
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
import { InfoField } from '../info-field/info-field'
import { useStores } from '@models'
import { translate } from '@translate'
import { ContextMenuAction } from 'react-native-context-menu-view'
import { BadBeatSummaryData, InfoIconCustomData, StatsFilterInterface } from '../../poker-modal-user-info.props'
import { FilterContextMenu } from '../filter-context-menu/filter-context-menu'
import { getImage, ImageType } from '@assets'

interface BadBeatCounterGameProps {
  badBeatSummaryData: BadBeatSummaryData
  setIsAnimShown: FunctionType
  isAnimShown: boolean
  onInfoIconPress: (field: string, isCustomText?: boolean, customData?: InfoIconCustomData) => void
  getGameBBCData: FunctionType
  runMeterFilters: StatsFilterInterface[]
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
}

const TIMING_DURATION = 600

interface IRunMeterConfig {
  image: ImageType
  label: string
  key: string
  color: string
}

const RunMeterConfig: IRunMeterConfig[] = [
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

  const { badBeatSummaryData, onInfoIconPress, isAnimShown, setIsAnimShown, getGameBBCData, runMeterFilters = [], selectedFilter, setSelectedFilter } = props
  const store = useStores()

  const ContextMenuActionsFilters: Array<ContextMenuAction> = useMemo(() => {
    const data: Array<ContextMenuAction> = []
    runMeterFilters?.forEach(filter => {
      if (filter.title) {
        data.push({ title: filter.title, selected: selectedFilter.key === filter.key })
      }
    })
    return data
  }, [runMeterFilters, selectedFilter])

  const { badBeatGuide, runMeterGuide } = store.AppStaticConfigStore.badBeatCounterConfig
  const runMeterMessage = useMemo(() => {
    return runMeterGuide?.runMeterSubtitle ? String(runMeterGuide.runMeterSubtitle).replace("__HANDS_FOR_RUN_SCORE__", String(selectedFilter.value)) : ''
  }, [selectedFilter])

  const runMeterHeader = translate('pokerTable.bbcRunMeterHeader')

  const bbGivenMessage = badBeatGuide?.bbGivenDescription || ''
  const bbGivenHeader = translate('pokerTable.bbcGivenHeader')

  const bbReceivedMessage = badBeatGuide?.bbReceivedDescription || ''
  const bbReceivedHeader = translate('pokerTable.bbcReceivedHeader')

  const bbShowdownMessage = badBeatGuide?.bbShowdownsDescription || ''
  const bbShowdownHeader = translate('pokerTable.bbcShowdownHandsHeader')

  const runMeterValue = useSharedValue(1)
  const runMeterScale = useSharedValue(0)
  const runMeterValueRef = useRef(1)

  const onContextMenuPress = useRef(({ nativeEvent }) => {
    if (nativeEvent?.index === 0 || nativeEvent?.index) {
      const userSelection = runMeterFilters[nativeEvent.index]
      if (userSelection?.value) {
        setSelectedFilter(userSelection)
        getGameBBCData(userSelection.value)
      }
    }
  }).current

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

  const animateNeedlePosition = useRef((runMeterToValue, animate) => {
    if (animate) {
      runMeterValue.value = withTiming(runMeterToValue, { duration: TIMING_DURATION }, () => {
        runOnJS(setIsAnimShown)(true)
      })
    } else {
      runMeterValue.value = runMeterToValue
    }
  }).current

  const onRunMeterPress = useCallback(() => {
    onInfoIconPress('BBCRunMeter', true, { message: runMeterMessage, header: runMeterHeader })
  }, [runMeterMessage])

  useEffect(() => {
    animateNeedlePosition(badBeatSummaryData.runMeterValue, runMeterValueRef.current !== badBeatSummaryData.runMeterValue)
    runMeterValueRef.current = badBeatSummaryData.runMeterValue
  }, [badBeatSummaryData.runMeterValue])

  useEffect(() => {
    animateNeedle()
  }, [])

  return (
    <View style={styles.StatisticContainer}>
      <View style={styles.BBImageContainer}>
        <CustomTouchableOpacity onPress={() => { onInfoIconPress('BBCGiven', true, { message: bbGivenMessage, header: bbGivenHeader }) }}>
          <CustomImageBackground source={getImage('image_bb_given')} style={styles.BBImage}>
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
          <CustomImageBackground source={getImage('image_bb_received')} style={styles.BBImage}>
            <AnimatedNumber
              value={badBeatSummaryData.badBeatsReceived}
              numberStyle={{ ...styles.BBText, ...styles.BBTextReceived }}
              height={30}
              animateOnLoad={!isAnimShown}
            />
          </CustomImageBackground>
        </CustomTouchableOpacity>
      </View>
      <View style={styles.RunMeterProgressContainer}>
        <View style={styles.RunMeterInfoContainer}>
          <CustomTouchableOpacity style={styles.RunMeterInfoLabelContainer} onPress={onRunMeterPress}><InfoField fieldName={'Run Meter'} /></CustomTouchableOpacity>
          <FilterContextMenu onContextMenuPress={onContextMenuPress} ContextMenuActionsFilters={ContextMenuActionsFilters} selectedTitle={selectedFilter.title} width={140} />
        </View>
        <CustomTouchableOpacity onPress={onRunMeterPress} style={styles.RunMeterProgressInnerContainer}>
          <CustomLinearGradient colors={RunMeterColors} style={styles.RunMeterProgress} useAngle={true} angle={90} />
          <View style={styles.RunMeterNeedleContainer}>
            <ReanimatedCustomImage source={getImage('image_run_meter_needle')} style={[styles.RunMeterNeedle, needleStyle]} />
            <Animated.View style={[styles.RunMeterBar, needlePositionStyle]}/>
           </View>
          <View style={styles.RunMeterImagesContainer}>
          {RunMeterConfig.map(item => (
            <View key={item.key}>
              <CustomImage source={getImage(item.image)} style={styles.RunMeterNeedleImage} />
              <CustomFastText style={[styles.RunMeterLabel, { color: item.color }]}>{item.label}</CustomFastText>
            </View>
          ))}
        </View>
        </CustomTouchableOpacity>
      </View>
    </View>
  )
})
