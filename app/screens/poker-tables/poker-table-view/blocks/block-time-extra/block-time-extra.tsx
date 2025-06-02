import { FLOP_STATE } from '@baazi-games/connector-services'
import React, { forwardRef, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { images, Device, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { CustomFastText, CustomImageBackground, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { PokerTableType } from '../../../../../models/poker-tables'

import { styles } from './block-time-extra.styles'

export interface BlockTimeExtraRef {
  showPreflopTimer: (isButtonPressed: boolean) => void
  setPreflopTimer: (time: number) => void
  hidePreflopTimer: () => void
  showExtraTimeClock: (time: number) => void
  hideExtraTimeClock: () => void
  tick: (time: number, preflopTime: number) => void
  setFlopState: (flopState: string) => void
}

export interface BlockTimeExtraProps {
  ref?: Ref<BlockTimeExtraRef>
  blocksNotInitialized: SharedValue<boolean>
  table: PokerTableType
}

export const BlockTimeExtra = forwardRef((props: BlockTimeExtraProps, ref: Ref<BlockTimeExtraRef>) => {
  const { table = {} as unknown as PokerTableType, blocksNotInitialized } = props

  const store = useStores()

  const bump = useSharedValue(0, true)

  const [extraTime, setExtraTime] = useState<number>(0)
  const [preflopExtraTime, setPreflopExtraTime] = useState<number>(0)
  const [isExtraTimeVisible, setIsExtraTimeVisible] = useState<boolean>(false)
  const [isPreflopExtraTimeVisible, setIsPreflopExtraTimeVisible] = useState<boolean>(false)
  const [isTooltipVisible, setIsTooltipVisible] = useState<boolean>(false)

  const [flopState, setFlopState] = useState<string>(FLOP_STATE.PRE_FLOP)

  const style = useAnimatedStyle(() => {
    const scale = interpolate(bump.value, [0, 0.5, 1], [1, 1.1, 1], Extrapolation.CLAMP)
    const rotate = interpolate(bump.value, [0, 0.25, 0.5, 0.75, 1], [0, -15, 0, 15, 0], Extrapolation.CLAMP)

    return Device.isIOS || blocksNotInitialized.value
      ? {
        transform: [{ scale }, { rotate: `${rotate}deg` }]
      }
      : {
        scaleX: scale,
        scaleY: scale
        // rotate: `${rotate}deg`,
      }
  })

  const clockValue: number = useMemo((): number => (flopState === FLOP_STATE.PRE_FLOP && table?.newGameEngine)
    ? preflopExtraTime
    : extraTime, [extraTime, flopState, preflopExtraTime])

  const handleExtraTimePress = useRef(() => {
    setIsPreflopExtraTimeVisible(false)
    setIsTooltipVisible(false)

    if (table.newGameEngine) {
      table.c?.preflopExtraTimeRequest()
    }

    trackEventCleverTap(TRACK_EVENTS.AVAIL_TIMEBANK_CLICKED, store.AuthStore, {
      hand_id: table.c?.gameState?.gameHandId,
      table_id: table.id,
      big_blind: table.c?.gameState?.gameBigBlind
    })
  }).current

  const hidePreflopTimer = useRef(() => {
    setIsTooltipVisible(false)
    setIsPreflopExtraTimeVisible(false)
  }).current

  const showPreflopTimer = useRef((isButtonPressed: boolean) => {
    setIsPreflopExtraTimeVisible(!isButtonPressed)
    if (
      !isButtonPressed &&
      Number(store.PokerTables.preflopExtraTimerInfoCount) < store.AppStaticConfigStore.gameTableConfig.preflopExtraTimerMaxCount
    ) {
      setIsTooltipVisible(true)
      store.PokerTables.incrementPreflopExtraTimerInfoCount()
    }
  }).current

  const showExtraTimeClock = useRef((time: number) => {
    setExtraTime(time)
    setIsExtraTimeVisible(true)
  }).current

  const hideExtraTimeClock = useRef(() => {
    setIsExtraTimeVisible(false)
    hidePreflopTimer()
  }).current

  const tick = useRef((time: number, preflopTime: number = 0, animate: boolean = false) => {
    setExtraTime(time)
    setPreflopExtraTime(preflopTime)
    if (!preflopTime) hidePreflopTimer()

    if (animate) {
      bump.value = 0
      bump.value = withTiming(1, { duration: 500 }, () => {
        bump.value = 0
      })
    }
  }).current

  useImperativeHandle(ref, () => ({
    showPreflopTimer,
    setPreflopTimer: setPreflopExtraTime,
    hidePreflopTimer,
    showExtraTimeClock,
    hideExtraTimeClock,
    tick,
    setFlopState
  }))

  return (
    <>
      {isTooltipVisible && isPreflopExtraTimeVisible
        ? (
          <View style={styles.TooltipContainer} pointerEvents="none">
            <View style={styles.Tooltip}>
              <CustomFastText style={styles.TooltipText}>Click here to avail pre-flop extra time</CustomFastText>
            </View>
            <View style={styles.TooltipTail} />
          </View>
        )
        : null}
      {isPreflopExtraTimeVisible
        ? (
          <CustomTouchableOpacity style={styles.PreflopExtraTimeContainer} onPress={handleExtraTimePress}>
            <CustomImageBackground style={styles.PreflopExtraTime} contentFit={'contain'} source={images.image_extra_time_button}>
              <CustomFastText style={styles.PreflopExtraTimeText}>{`${preflopExtraTime}s`}</CustomFastText>
            </CustomImageBackground>
          </CustomTouchableOpacity>
        )
        : null
      }
      {
        isExtraTimeVisible
          ? (
            <Reanimated.View style={[styles.Container, table?.isTourney ? styles.ContainerTourney : {}, style]} pointerEvents={'none'}>
              <CustomImageBackground style={styles.ClockIcon} contentFit={'contain'} source={images.image_extra_time}>
                <CustomFastText style={styles.ClockText}>{clockValue}</CustomFastText>
              </CustomImageBackground>
            </Reanimated.View>
          )
          : null
      }
    </>
  )
})
