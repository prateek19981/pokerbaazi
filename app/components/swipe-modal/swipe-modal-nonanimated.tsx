import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { ActivityIndicator, KeyboardAvoidingView, View } from 'react-native'
import { colors } from '@theme'
import { CustomPressable, CustomText } from '../custom-native-components'
import { SwipeModalProps } from './swipe-modal.props'
import { styles } from './swipe-modal.styles'
import { Logger } from '@baazi-games/rn-services-logger'

export const SwipeModalNonAnimated = memo(forwardRef((props: SwipeModalProps, ref) => {
  const {
    title,
    children,
    isVisible,
    showHeader = true,
    backdropColor = colors.palette.black0090,
    modalStyle,
    containerStyle,
    contentContainerStyle,
    loaderContainerStyle,
    loaderStyle,
    onModalOpening,
    onModalClosing,
    onModalShow,
    onModalHide,
    onBackdropPress,
    avoidKeyboard = false,
    keyboardVerticalOffset = 0,
    visibleInitially = false,
    lazy = false,
    renderContent = true,
    loaderContainerRef,
    loaderRef,
    loaderSize = 'large',
    loaderColor = colors.palette.grey99,
    headerContainerStyle,
    tag = "UNKNOWN_MODAL"
  } = props

  const isSameReference = onModalHide === onBackdropPress
  const SubContainer = avoidKeyboard ? KeyboardAvoidingView : View

  const _isVisible = useRef<boolean>(false)
  const backdropPressed = useRef<boolean>(false)
  const containerRef = useRef<View>(null)
  const backdropRef = useRef<View>(null)

  const show = useCallback(async () => {
    Logger.info(tag, 'show NON_ANIMATED')
    if (!_isVisible.current) {
      _isVisible.current = true
      containerRef?.current?.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      backdropRef?.current?.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      onModalOpening && onModalOpening()
      onModalShow && onModalShow()
    }
  }, [onModalShow, onModalOpening])

  const hide = useCallback(async () => {
    Logger.info(tag, 'hide NON_ANIMATED')
    if (_isVisible.current) {
      _isVisible.current = false
      onModalClosing && onModalClosing()
      if (!isSameReference) {
        onModalHide && onModalHide()
      }
      backdropPressed.current = false
      containerRef?.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
      backdropRef?.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
    }
  }, [onModalHide, onModalClosing])

  const handleOnBackdropPress = useCallback(() => {
    backdropPressed.current = true
    onBackdropPress()
  }, [isVisible])

  useEffect(() => {
    isVisible ? show() : hide()
  }, [isVisible])

  useEffect(() => {
    return () => {
      Logger.info(tag, 'DESTROYED')
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide }))

  Logger.info(tag, 'RE-RENDER', { renderContent })
  return (
    <View ref={containerRef} style={[styles.Container, modalStyle, visibleInitially && styles.ContainerOpacity]}>
      <CustomPressable animated={false} ref={backdropRef} style={[styles.ModalBackground, { backgroundColor: backdropColor }]} onPress={(onBackdropPress && handleOnBackdropPress) || null} />
      <SubContainer behavior={'padding'} style={[styles.SubContainer, containerStyle]} pointerEvents={'box-none'} keyboardVerticalOffset={keyboardVerticalOffset}>
        {showHeader ? <View style={styles.CloseButtonContainer} /> : null}
        <View
          style={[
            showHeader ? styles.ModalHeaderRoundBorder : styles.ModalHeaderBorder,
            contentContainerStyle,
          ]}
        >
          {showHeader ? (
            <CustomPressable animated={false} onPress={hide} style={[styles.ModalHeaderContainer, headerContainerStyle]}>
              <CustomText style={styles.ModalHeaderTitle}> {title} </CustomText>
            </CustomPressable>
          ) : null}
          {(!lazy || renderContent) ? children : null}
          <View ref={loaderContainerRef} style={[styles.LoaderContainer, loaderContainerStyle]}>
            <ActivityIndicator ref={loaderRef} style={loaderStyle} size={loaderSize} color={loaderColor} animating={false}/>
          </View>
        </View>
      </SubContainer>
    </View>
  )
}))
