import React, { useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { PanGestureHandler } from 'react-native-gesture-handler'
import Animated, { useAnimatedGestureHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'

import { CustomPressable, CustomText } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { Options } from '../options'
import { makeStyles } from './debug-modal.styles'

const BUTTON_SIZE = 50
const MIN_TRANSLATE_X = 0
const MIN_TRANSLATE_Y = 100
const MAX_TRANSLATE_X = Device.screenWidth - BUTTON_SIZE
const MAX_TRANSLATE_Y = Device.screenHeight - BUTTON_SIZE
export const DebugModal = observer(() => {

  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const translateX = useSharedValue(MAX_TRANSLATE_X)
  const translateY = useSharedValue((Device.screenHeight - BUTTON_SIZE) / 2)

  const { showDebugModal, showDebugButton } = store.DebuggerStore

  const onOpenOptions = useRef(() => {
    store.DebuggerStore.setShowDebugModal(true)
  }).current

  const onCloseOptions = useRef(() => {
    store.DebuggerStore.setShowDebugModal(false)
  }).current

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

  if (showDebugModal) {
    return (
      <View style={styles.Container}>
        <ScrollView style={styles.ScrollView}>
          <Options/>
        </ScrollView>
        <CustomPressable style={styles.CloseButton} onPress={onCloseOptions}>
          <CustomText>CLOSE</CustomText>
        </CustomPressable>
      </View>
    )
  } else if (showDebugButton) {
    return (
      <PanGestureHandler onGestureEvent={onGestureEvent}>
        <Animated.View style={animatedStyle}>
          <CustomPressable style={styles.Button} onPress={onOpenOptions}>
            <CustomText>DEBUG</CustomText>
          </CustomPressable>
        </Animated.View>
      </PanGestureHandler>
    )
  }
  return null
})
