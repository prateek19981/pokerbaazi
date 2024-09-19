import { Device } from '@baazi-games/rn-utils-device'
import { CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React, { useEffect, useRef, useState } from 'react'
import { ScrollView, ViewStyle } from 'react-native'
import { ModalType } from '../index'
import { makeStyles } from './modal-bottom-slides.styles'

interface ModalBottomSlidesProps {
  activeSlide: number
  renderData: React.ReactNode[]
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
  const [isLayoutRendered, setIsLayoutRendered] = useState(false)

  useEffect((): void => {
    if (isLayoutRendered) {
      scrollViewRef.current?.scrollTo({ x: activeSlide * SLIDE_WIDTH, animated: true })
    }
  }, [activeSlide, isLayoutRendered])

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
          onLayout={() => setIsLayoutRendered(true)}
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
