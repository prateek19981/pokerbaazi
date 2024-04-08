import React, { useEffect, useRef } from 'react'
import { useTheme } from '@theme'
import { makeStyles } from './modal-bottom-slides.styles'
import { CustomView, SwipeModal } from '@components'
import { Device } from '@baazi-games/rn-utils-device'
import { ScrollView, ViewStyle } from 'react-native'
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
const SLIDE_WIDTH = Device.screenWidth - 4
export const ModalBottomSlides: React.FunctionComponent<ModalBottomSlidesProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { activeSlide, renderData, isVisible, onModalHide, tag = '', containerStyle = {}, enableSwipe = true } = props
  const scrollViewRef = useRef(null)

  useEffect(() => {
    scrollViewRef.current?.scrollTo({ x: activeSlide * SLIDE_WIDTH, animated: true })
  }, [activeSlide])

  return (
    <SwipeModal
      tag={tag || 'ModalBottomSlides'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      avoidKeyboard={true}
      containerStyle={styles.ModalContainer}
      modalType={ModalType.ANIMATED}
      enableSwipe={enableSwipe}
    >
      <CustomView style={[styles.Container, containerStyle]}>
        {props.children && props.children}
        <ScrollView
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
          ref={scrollViewRef}
          keyboardShouldPersistTaps={'always'}
          horizontal
        >
          {renderData.map((RenderItem: any, index: number) => (
            <CustomView key={index} style={styles.SlideContainer}>
              {activeSlide === index && RenderItem}
            </CustomView>
          ))}
        </ScrollView>
      </CustomView>
    </SwipeModal>
  )
}
