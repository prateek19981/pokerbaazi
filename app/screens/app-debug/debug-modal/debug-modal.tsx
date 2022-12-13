import React, { useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { PanGestureHandler } from 'react-native-gesture-handler'
import Animated, { useAnimatedGestureHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'

import { CustomPressable, CustomText } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './debug-modal.styles'
import { AppDebug } from '../app-debug'

const BUTTON_SIZE = 50
const MIN_TRANSLATE_X = 0
const MIN_TRANSLATE_Y = 100
const MAX_TRANSLATE_X = Device.screenWidth - BUTTON_SIZE
const MAX_TRANSLATE_Y = Device.screenHeight - BUTTON_SIZE

const DebugButton = React.memo(() => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const translateX = useSharedValue(MAX_TRANSLATE_X)
  const translateY = useSharedValue((Device.screenHeight - BUTTON_SIZE) / 2)

  const onGestureEvent = useAnimatedGestureHandler({
    onStart: (_, ctx:any) => {
      ctx.startX = translateX.value
      ctx.startY = translateY.value
    },

    onActive: (event, ctx) => {
      translateX.value = Math.min(Math.max(ctx.startX + event.translationX, MIN_TRANSLATE_X), MAX_TRANSLATE_X)
      translateY.value = Math.min(Math.max(ctx.startY + event.translationY, MIN_TRANSLATE_Y), MAX_TRANSLATE_Y)
    },

  })

  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: BUTTON_SIZE,
      width: BUTTON_SIZE,
      position: 'absolute',
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    }
  })

  const onOpenOptions = useRef(() => {
    store.DebuggerStore.setShowDebugModal(true)
  }).current

  return (
    <PanGestureHandler onGestureEvent={onGestureEvent}>
      <Animated.View style={animatedStyle}>
        <CustomPressable style={styles.Button} onPress={onOpenOptions}>
          <CustomText>DEBUG</CustomText>
        </CustomPressable>
      </Animated.View>
    </PanGestureHandler>
  )
}, () => true)

export const DebugModal = observer(() => {

  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { showDebugModal, showDebugButton } = store.DebuggerStore

  const onCloseOptions = useRef(() => {
    store.DebuggerStore.setShowDebugModal(false)
  }).current

  if (showDebugModal) {
    return (
      <View style={styles.Container}>
        <AppDebug />
        <CustomPressable style={styles.CloseButton} onPress={onCloseOptions}>
          <CustomText>CLOSE</CustomText>
        </CustomPressable>
      </View>
    )
  } else if (showDebugButton) {
    return <DebugButton/>
  }
  return null
})
