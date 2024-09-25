import { getImage, ImageType } from '@assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import {
  AnimatedNumber,
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomTouchableOpacity,
  IStatsItem,
  onPressStatsInfo,
  ReanimatedCustomImage,
  StatKeysType
} from '@components'
import { useStores } from '@models'
import { SHOTS_GAME_STATS_GAME_TYPE } from '@services'
import { translate } from '@translate'
import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { ContextMenuAction } from 'react-native-context-menu-view'
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming
} from 'react-native-reanimated'
import { BadBeatSummaryData, StatsFilterInterface } from '../../poker-modal-user-info.props'
import { FilterContextMenu } from '../filter-context-menu/filter-context-menu'
import { InfoField } from '../info-field/info-field'
import { RunMeterColors, RunMeterInnerProgressWidth, RunMeterNeedleWidth, styles } from './bad-beat-counter-game.styles'

export interface BadBeatCounterGameProps {
  badBeatSummaryData: BadBeatSummaryData
  setIsAnimShown: (value: boolean) => void
  isAnimShown: boolean
  getGameBBCData: (gameHandsForRunScore?: number) => Promise<void>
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
  { image: 'bbc_very_cold', label: 'Ice Cold', key: 'iceCold', color: RunMeterColors[0] },
  { image: 'bbc_cold', label: 'Cold', key: 'cold', color: RunMeterColors[1] },
  { image: 'bbc_neutral', label: 'Neutral', key: 'neutral', color: RunMeterColors[2] },
  { image: 'bbc_hot', label: 'Hot', key: 'hot', color: RunMeterColors[3] },
  { image: 'bbc_very_hot', label: 'Fiery Hot', key: 'fieryHot', color: RunMeterColors[4] }
]

const InitialRunMeterPosition = RunMeterInnerProgressWidth - RunMeterNeedleWidth
const RunMeterInputRange = [0.333, 1.667]
const RunMeterOutputRange = [0, InitialRunMeterPosition]

export const BadBeatCounterGame = memo((props: BadBeatCounterGameProps) => {

  const { badBeatSummaryData, isAnimShown, setIsAnimShown, getGameBBCData, runMeterFilters = [], selectedFilter, setSelectedFilter } = props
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
  const runMeterMessage = useMemo(() => runMeterGuide?.runMeterSubtitle ? String(runMeterGuide.runMeterSubtitle).replace('__HANDS_FOR_RUN_SCORE__', String(selectedFilter.value)) : '', [selectedFilter])
  const runMeterHeader = translate('pokerTable.bbcRunMeterHeader')

  const bbGivenMessage = badBeatGuide?.bbGivenDescription || ''
  const bbGivenHeader = translate('pokerTable.bbcGivenHeader')

  const bbReceivedMessage = badBeatGuide?.bbReceivedDescription || ''
  const bbReceivedHeader = translate('pokerTable.bbcReceivedHeader')

  const bbShowdownMessage = badBeatGuide?.bbShowdownsDescription || ''
  const bbShowdownHeader = translate('pokerTable.bbcShowdownHandsHeader')

  const bbcStatsData: IStatsItem[] = useMemo(() => [
    {
      infoHeader: bbGivenHeader,
      infoMessage: bbGivenMessage,
      statKey: StatKeysType.BBC_GIVEN
    },
    {
      infoHeader: bbReceivedHeader,
      infoMessage: bbReceivedMessage,
      statKey: StatKeysType.BBC_RECEIVED
    },
    {
      infoHeader: bbShowdownHeader,
      infoMessage: bbShowdownMessage,
      statKey: StatKeysType.BBC_SHOWDOWN
    },
    {
      infoHeader: runMeterHeader,
      infoMessage: runMeterMessage,
      statKey: StatKeysType.BBC_RUN_METER
    }
  ], [runMeterMessage, runMeterHeader, bbShowdownMessage, bbShowdownHeader, bbReceivedHeader, bbReceivedMessage, bbGivenMessage, bbGivenHeader])

  const runMeterValue = useSharedValue(1, true)
  const runMeterScale = useSharedValue(0, true)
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
        { translateX }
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

  const animateNeedlePosition = useRef((runMeterToValue: number, animate: boolean) => {
    if (animate) {
      runMeterValue.value = withTiming(runMeterToValue, { duration: TIMING_DURATION }, () => {
        runOnJS(setIsAnimShown)(true)
      })
    } else {
      runMeterValue.value = runMeterToValue
    }
  }).current

  const onPressBBCStats = useCallback((itemKey: StatKeysType) => {
    onPressStatsInfo(itemKey, SHOTS_GAME_STATS_GAME_TYPE.BBC, bbcStatsData, false)
  }, [bbcStatsData])

  const onRunMeterPress = useCallback(() => {
    onPressBBCStats(StatKeysType.BBC_RUN_METER)
  }, [onPressBBCStats])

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
        <CustomTouchableOpacity onPress={() => onPressBBCStats(StatKeysType.BBC_GIVEN)}>
          <CustomImageBackground source={getImage('bbc_given_bg')} style={styles.BBImage} resizeMode={'contain'}>
            <AnimatedNumber
              value={badBeatSummaryData.badBeatsGiven}
              numberStyle={{ ...styles.BBText, ...styles.BBTextGiven }}
              height={30}
              animateOnLoad={!isAnimShown}
            />
          </CustomImageBackground>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.ShowdownContainer} onPress={() => onPressBBCStats(StatKeysType.BBC_SHOWDOWN)}>
          <CustomImageBackground source={getImage('bbc_showdown_bg')} style={styles.BBShowdownImage}>
            <AnimatedNumber
              value={convertNumberToCommasKLC(badBeatSummaryData.showdownHands, true, false, true, false)}
              numberStyle={styles.CounterShowdownNumber}
              height={24}
              animateOnLoad={!isAnimShown}
            />
            <InfoField fieldName={'Showdowns'} />
          </CustomImageBackground>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={() => onPressBBCStats(StatKeysType.BBC_RECEIVED) }>
          <CustomImageBackground source={getImage('bbc_received_bg')} style={styles.BBImage} resizeMode={'contain'}>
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
            <ReanimatedCustomImage source={getImage('down_triangle_filled')} style={[styles.RunMeterNeedle, needleStyle]} />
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
