import React, { useEffect } from 'react'
import { useTheme } from '@theme'
import { makeStyles } from './modal-bottom-slides.styles'
import { CustomView, SwipeModal } from '@components'
import Animated, { useAnimatedStyle, useSharedValue, Easing, withTiming } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'
import { ViewStyle } from 'react-native'
import { ModalType } from '../index'

interface ModalBottomSlidesProps {
  activeSlide: number
  renderData: any
  isVisible: boolean
  onModalHide: FunctionType
  tag?: string
  containerStyle?: ViewStyle
  children?: React.ReactNode
  enableSwipe?: boolean
}
export const ModalBottomSlides: React.FunctionComponent<ModalBottomSlidesProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { activeSlide, renderData, isVisible, onModalHide, tag = '', containerStyle = {}, enableSwipe = true } = props
  const offset = useSharedValue(0)

  useEffect(() => {
    offset.value = withTiming(-activeSlide * (Device.screenWidth - 4), {
      duration: 300,
      easing: Easing.out(Easing.cubic),
    })
  }, [activeSlide])

  const animatedParentStyles = useAnimatedStyle(
    () => ({
      transform: [{ translateX: offset.value }],
    }),
    [activeSlide],
  )

  return (
    <SwipeModal
      tag={tag || 'ModalBottomSlides'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      // onModalClosing={onModalHide}
      animationOffset={-500}
      showHeader={false}
      avoidKeyboard={true}
      containerStyle={styles.ModalContainer}
      modalType={ModalType.ANIMATED}
      enableSwipe={enableSwipe}
    >
      <CustomView style={[styles.Container, containerStyle]}>
        {props.children && props.children}
        <Animated.View style={[styles.AnimatedSlide, animatedParentStyles]}>
          {renderData.map((RenderItem: any, index: number) => (
            <CustomView key={index} style={styles.SlideContainer}>
              {activeSlide === index && RenderItem}
            </CustomView>
          ))}
        </Animated.View>
      </CustomView>
    </SwipeModal>
  )
}
