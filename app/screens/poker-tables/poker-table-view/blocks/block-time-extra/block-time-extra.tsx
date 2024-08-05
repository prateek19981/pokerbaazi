import React, { forwardRef, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import Animated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { images, Device, animateTiming, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { CustomFastText, CustomImageBackground, CustomTouchable } from '@components'
import { useStores } from '@models'
import { PokerTableType } from '../../../../../models/poker-tables'
import { DURATION_TYPE } from '../../poker-table-view.config.ts'

import { styles } from './block-time-extra.styles'

export interface BlockTimeExtraRef {
  showPreflopTimer: (animate: boolean) => Promise<void>
  setPreflopTimer: (time: number) => Promise<void>
  hidePreflopTimer: (animate: boolean) => Promise<void>
  show: (animate: boolean, time: number) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  tick: (time: number, preflopTime: number) => void
}

export interface BlockTimeExtraProps {
  duration: DURATION_TYPE
  ref?: Ref<BlockTimeExtraRef>,
  blocksNotInitialized: SharedValue<boolean>,
  table: PokerTableType
}

export const BlockTimeExtra = forwardRef((props: BlockTimeExtraProps, ref: Ref<BlockTimeExtraRef>) => {
  const { table, blocksNotInitialized, duration: DURATION } = props

  const store = useStores()

  const visibility = useSharedValue(0, true)
  const bump = useSharedValue(0, true)
  const preflopScale = useSharedValue(1, true)
  const preflopVisibility = useSharedValue(0, true)

  const [extraTime, setExtraTime] = useState<string>('00')
  const [preflopExtraTime, setPreflopExtraTime] = useState<string>('0s')
  const [buttonPressed, setButtonPressed] = useState<boolean>(false)
  const [isTooltipVisible, setIsTooltipVisible] = useState<boolean>(false)

  const style = useAnimatedStyle(() => {
    const scale = interpolate(bump.value, [0, 0.5, 1], [1, 1.1, 1], Extrapolation.CLAMP)
    const rotate = interpolate(bump.value, [0, 0.25, 0.5, 0.75, 1], [0, -15, 0, 15, 0], Extrapolation.CLAMP)

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibility.value,
      transform: [
        { scale },
        { rotate: `${rotate}deg` }
      ]
    } : {
      opacity: visibility.value,
      scaleX: scale,
      scaleY: scale,
      // rotate: `${rotate}deg`,
    }
  })

  const preflopExtraTimeStyle = useAnimatedStyle(() => {
    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: preflopVisibility.value,
      transform: [
        { scale: preflopScale.value },
      ]
    } : {
      opacity: preflopVisibility.value,
      scaleX: preflopScale.value,
      scaleY: preflopScale.value,
    }
  })

  const updateTextAmount = useRef((time: number) => {
    const text = `0${time}`.slice(-2)
    setExtraTime(`${text}`)
  }).current

  const updatePreflopExtraTime = useRef((time: number) => {
    setPreflopExtraTime(`${time}s`)
  }).current

  const handleExtraTimePress = useCallback(() => {
    if (buttonPressed) return

    preflopScale.value = 0.8
    setButtonPressed(true)
    table.c?.preflopExtraTimeRequest()

    trackEventCleverTap(TRACK_EVENTS.AVAIL_TIMEBANK_CLICKED, store.AuthStore, {
      hand_id: table.c?.gameState?.gameHandId,
      table_id: table.id,
      big_blind: table.c?.gameState?.gameBigBlind,
    })
  }, [buttonPressed, table])

  const hidePreflopTimer = useRef(async (animate: boolean) => {
    setIsTooltipVisible(false)
    await animateTiming(preflopVisibility, 0, animate && { duration: DURATION.TIME_EXTRA_HIDE }, () => setButtonPressed(false))
  }).current

  useImperativeHandle(ref, () => ({

    showPreflopTimer: async (animate: boolean, isButtonPressed: boolean = false) => {
      preflopScale.value = isButtonPressed ? 0.8 : 1
      setButtonPressed(isButtonPressed)
      await animateTiming(preflopVisibility, 1, animate && { duration: DURATION.TIME_EXTRA_SHOW }, () => {
        if (!isButtonPressed && parseInt(store.PokerTables.preflopExtraTimerInfoCount) < store.AppStaticConfigStore.gameTableConfig.preflopExtraTimerMaxCount) {
          setIsTooltipVisible(true)
          store.PokerTables.incrementPreflopExtraTimerInfoCount()
        }
      })
    },

    setPreflopTimer: async (time: number) => {
      updatePreflopExtraTime(time)
    },

    hidePreflopTimer,

    show: async (animate: boolean, time: number) => {
      updateTextAmount(time)
      await animateTiming(visibility, 1, animate && { duration: DURATION.TIME_EXTRA_SHOW })
    },

    hide: async (animate: boolean) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.TIME_EXTRA_HIDE })
      hidePreflopTimer(animate)
    },

    tick: async (time: number, preflopTime: number = 0) => {
      updateTextAmount(time)

      updatePreflopExtraTime(preflopTime)
      if (!preflopTime) hidePreflopTimer(true)

      bump.value = 0
      await animateTiming(bump, 1, { duration: 500 })
      bump.value = 0
    },

  }))

  return (
    <>
      {isTooltipVisible && <View style={styles.TooltipContainer} pointerEvents='none'>
        <View style={styles.Tooltip}>
          <CustomFastText style={styles.TooltipText}>Click here to avail pre-flop extra time</CustomFastText>
        </View>
        <View style={styles.TooltipTail} />
      </View>}
      <Animated.View style={[styles.PreflopExtraTimeContainer, preflopExtraTimeStyle]}>
        <CustomTouchable onPress={handleExtraTimePress}>
          <CustomImageBackground style={styles.PreflopExtraTime} contentFit={'contain'} source={images[buttonPressed ? 'image_extra_time_button_clicked' : 'image_extra_time_button']}>
            <CustomFastText style={[styles.PreflopExtraTimeText, buttonPressed && styles.PreflopExtraTimePressedText]}>{preflopExtraTime}</CustomFastText>
          </CustomImageBackground>
        </CustomTouchable>
      </Animated.View>
      <Animated.View style={[styles.Container, style]} pointerEvents={'none'}>
        <CustomImageBackground style={styles.Icon} contentFit={'contain'} source={images['image_extra_time']}>
          <CustomFastText style={styles.Text}>{extraTime}</CustomFastText>
        </CustomImageBackground>
      </Animated.View>
    </>
  )

})
