import { getImage } from '@assets'
import { CustomImage, CustomPressable } from '@components'
import { HOME_SECTIONS } from '@constants'
import { PSL_WIDGET_STATE, useStores } from '@models'
import { Device } from '@utils'
import React, { FC, memo, useCallback, useMemo } from 'react'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { styles } from './home-screen-psl-button.styles'

interface IHomeFloatingPSLButton {
  onPress: (homePSLIdx: number) => void
}

const BUTTON_SIZE = 56
const MIN_TRANSLATE_X = 2
const MIN_TRANSLATE_Y = 100
const MAX_TRANSLATE_X = Device.screenWidth - BUTTON_SIZE - 2
const MAX_TRANSLATE_Y = Device.screenHeight - BUTTON_SIZE - 100

export const HomeFloatingPSLButton: FC<IHomeFloatingPSLButton> = memo(({ onPress }) => {
  const store = useStores()

  const translateX = useSharedValue(MAX_TRANSLATE_X, true)
  const translateY = useSharedValue((Device.screenHeight - BUTTON_SIZE) / 2, true)
  const scale = useSharedValue(1, true)

  const offset = useSharedValue({ x: 0, y: 0 }, true)

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .onStart(() => {
          offset.value = { x: translateX.value, y: translateY.value }
          scale.value = withSpring(0.75)
        })
        .onChange(({ translationX, translationY }) => {
          scale.value = withSpring(1.5)
          translateX.value = Math.min(Math.max(offset.value.x + translationX, MIN_TRANSLATE_X), MAX_TRANSLATE_X)
          translateY.value = Math.min(Math.max(offset.value.y + translationY, MIN_TRANSLATE_Y), MAX_TRANSLATE_Y)
        })
        .onFinalize(({ velocityX }) => {
          if (Math.abs(translateX.value - MIN_TRANSLATE_X) > Math.abs(MAX_TRANSLATE_X - translateX.value)) {
            translateX.value = withSpring(MAX_TRANSLATE_X, { velocity: velocityX })
          } else {
            translateX.value = withSpring(MIN_TRANSLATE_X, { velocity: velocityX })
          }
          scale.value = withSpring(1)
        }),
    []
  )

  const animatedStyle = useAnimatedStyle(() => ({
    height: BUTTON_SIZE,
    width: BUTTON_SIZE,
    position: 'absolute',
    transform: [{ translateX: translateX.value }, { translateY: translateY.value }, { scale: scale.value }]
  }))
  const pslConfig = store.AppStaticConfigStore.pslConfig ?? {}
  const isButtonEnabled = pslConfig?.isFloatingButtonEnabled
  const isPSLEnabled = pslConfig?.isEnabled && store.PSLStore.widgetState !== PSL_WIDGET_STATE.NONE
  const homeSections = store.AppStaticConfigStore.fullHomeConfig?.homeConfig?.sections ?? []

  const onButtonPress = useCallback(() => {
    const pslIdx = homeSections.findIndex?.((section) => section?.key === HOME_SECTIONS.PSL_WIDGET)
    if (pslIdx >= 0 && onPress) onPress(pslIdx)
  }, [homeSections, onPress])

  if (!(isPSLEnabled && isButtonEnabled)) return <></>

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={animatedStyle}>
        <CustomPressable style={styles.ImageContainer} pressInScale={0.96} onPress={onButtonPress}>
          <CustomImage style={styles.ButtonImage} source={getImage('psl_floating_button')} />
        </CustomPressable>
      </Animated.View>
    </GestureDetector>
  )
})
