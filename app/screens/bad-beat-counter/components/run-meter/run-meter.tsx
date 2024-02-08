import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'

import { styles } from './run-meter.styles'
import {
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomTouchableOpacity,
  FilterButton,
  RunMeter as CircularRunMeter,
  RunMeterType,
} from '@components'
import { AppHaptics, Device, images } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { getRunMeterData } from '../../bad-beat-counter.utils'
import { observer } from 'mobx-react-lite'
import { ScrollView } from 'react-native-gesture-handler'

interface RunMeterProps {
  runMeterFilters: any[]
  fetchBadBeatData: FunctionType
}

const RunMeterComponent = observer((props: RunMeterProps) => {
  const store = useStores()
  const { runMeterStates, defaultRunMeterState, runMeterGuide } = store.AppStaticConfigStore.badBeatCounterConfig
  const { runMeterScore, setBadBeatCommonModalVisibility } = store.BadBeatCounterStore

  const { runMeterFilters, fetchBadBeatData } = props

  const [currentState, setCurrentState] = useState(defaultRunMeterState)
  const filterButtonsRef = useRef(runMeterFilters.map(() => null)).current
  const currentFilterSelectedIndex = useRef(0)
  const [handsForRunScore, setHandsForRunScore] = useState(runMeterFilters[0]?.value || 10)
  const subTitle = String(runMeterGuide?.runMeterSubtitle).replace("__HANDS_FOR_RUN_SCORE__", handsForRunScore)

  const filtersScrollRef = useRef<ScrollView>(null)

  const onPress = useCallback(() => {
    const currentSelectedRunMeterGuide = { ...runMeterGuide }
    if (currentSelectedRunMeterGuide?.descriptions) {
      const newDescriptions = []
      currentSelectedRunMeterGuide.descriptions.forEach(description => {
        newDescriptions.push(String(description).replace("__HANDS_FOR_RUN_SCORE__", handsForRunScore))
      })
      currentSelectedRunMeterGuide.descriptions = newDescriptions
    }
    setBadBeatCommonModalVisibility(true, currentSelectedRunMeterGuide)
  }, [handsForRunScore, runMeterGuide])

  useEffect(() => {
    setCurrentState(getRunMeterData(runMeterScore, runMeterStates, defaultRunMeterState))
  }, [runMeterScore])

  const onFilterButtonPress = useRef(async (key: string, index: number) => {
    if (index !== currentFilterSelectedIndex.current) {
      store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
      const currentIndex = currentFilterSelectedIndex.current
      filtersScrollRef.current?.scrollTo({ x: (index * 150), y: 0, animated: true })
      await Promise.all([
        filterButtonsRef[currentIndex]?.toggleFilter(0),
        filterButtonsRef[index]?.toggleFilter(1)
      ])
      fetchBadBeatData(runMeterFilters[index].value || 10)
      currentFilterSelectedIndex.current = index
      setHandsForRunScore(runMeterFilters[index]?.value || 10)
    }
  }).current

  return (
    <View testID="run_meter_whole">
      <View style={styles.TitleContainer}>
        <View style={styles.Flex} testID="run_meter">
          <CustomText style={styles.Title}>{translate('badBeatCounter.runMeter')}</CustomText>
          <CustomTouchableOpacity activeOpacity={0.7} style={styles.IconContainer} onPress={onPress}>
            <CustomImage style={styles.Icon} source={images['image_run_meter_icon']} resizeMode={'contain'} />
          </CustomTouchableOpacity>
        </View>
        {subTitle ? <CustomText style={styles.RunMeterHint}>{`${subTitle}`} </CustomText> : null}
        {runMeterFilters?.length
          ? <ScrollView ref={filtersScrollRef} style={styles.FiltersContainer} horizontal={true}>
              {runMeterFilters.map(({ title, key }, index) => (
                <FilterButton
                  ref={(ref) => (filterButtonsRef[index] = ref)}
                  key={'button-' + index}
                  title={title}
                  filterKey={key}
                  onPress={() => onFilterButtonPress(key, index)}
                  totalFilterCount={0}
                  iconPosition={'right'}
                  isForceDark={true}
                  isInitialSelected={index === currentFilterSelectedIndex.current}
                  rightIconName={'tick'}
                />
              ))}
            </ScrollView>
          : null}
      </View>
      <View style={styles.Container}>
        <CircularRunMeter
          type={RunMeterType.Circular}
          runMeterValue={runMeterScore}
          width={Device.screenWidth - 70}
          animationDuration={1000}
        />
        <CustomImageBackground style={styles.RunMeterTextBackground} resizeMode={'contain'} source={images['image_run_meter_text_bg']}>
          <CustomText style={styles.RunMeterText}>{currentState.runMeterText}</CustomText>
        </CustomImageBackground>
      </View>
    </View>
  )
})

export const RunMeter = memo(RunMeterComponent)
