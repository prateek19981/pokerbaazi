import React, { useEffect } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'

import { CustomFastText, CustomLottieView, CustomTouchableOpacity, ToasterFooterButtonsInterface } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { AppHaptics, Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { SNACKBAR_STATUS, SnackbarStatus, SnackbarStatusColor, SnackbarStatusVibration } from '@constants'

import { ModalAnimation, ModalType, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { makeStyles } from './snackbar.style'
import { BlurView } from '@react-native-community/blur'

export interface SnackbarProps {
  id?: string
  remove?: FunctionType
  message: string
  messageStyle?: StyleProp<ViewStyle>
  duration: number
  autoHide: boolean
  error: string
  status: SnackbarStatus | SNACKBAR_STATUS
  dynamicValues?: any
  actionButton?: ToasterFooterButtonsInterface
  isCustomSnackbar?: boolean
  customComponent?: React.ReactNode
  contentContainerCustomStyle?: StyleProp<ViewStyle>
}

const getToasterLottie = (status: SnackbarStatus | SNACKBAR_STATUS) => {
  switch (status) {
    case SnackbarStatus.DONE:
    case SnackbarStatus.SUCCESS:
      return require('../../assets/lotties/snackbar-success.json')
    case SnackbarStatus.ERROR:
    case SnackbarStatus.REQUESTED:
    case SnackbarStatus.PENDING:
    case SnackbarStatus.FAILURE:
    default:
      return require('../../assets/lotties/snackbar-info.json')
  }
}

const CustomBlurView = Device.isIOS ? BlurView : View

interface FooterButtonProps extends ToasterFooterButtonsInterface {
  message: string
  close?: FunctionType
}

const FooterButton = (props: FooterButtonProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { buttonStyle, textStyle, onPress, text, close, message } = props

  const pressData = { 'footer_text': text, 'message_text': message }
  const onButtonPress = () => {
    trackEventCleverTap(TRACK_EVENTS.SNACKBAR_FOOTER_BUTTON_PRESS, store?.AuthStore, pressData)
    onPress?.()
    close?.()
  }

  if (!text) return null

  return (
    <CustomTouchableOpacity style={[styles.FooterButton, buttonStyle]} onPress={onButtonPress}>
      <CustomFastText style={[styles.FooterText, textStyle]}>{text}</CustomFastText>
    </CustomTouchableOpacity>
  )
}

export const Snackbar = (props: SnackbarProps) => {
  const {
    id,
    status,
    message,
    messageStyle,
    remove,
    autoHide,
    duration,
    actionButton = null,
    isCustomSnackbar = false,
    customComponent = null,
    contentContainerCustomStyle
  } = props
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  useEffect(() => {
    if (store.PokerTables.isVibrationSelected) {
      AppHaptics.notificationAsync(SnackbarStatusVibration[status])
    }
    if (autoHide && remove) {
      const id = setTimeout(remove, duration)
      return () => clearTimeout(id)
    } else {
      return () => {}
    }
  }, [])

  return (
    <SwipeModal
      tag={'ToasterSnackbar'}
      slideDirection={'top'}
      backdropColor={colors.palette.transparent}
      containerStyle={styles.ModalContainerStyle}
      contentContainerStyle={[styles.ContentContainer, { borderColor: isCustomSnackbar ? SnackbarStatusColor[status] || 'defaultColor' : 'defaultColor'}, Device.isAndroid && styles.ContentContainerAndroid, contentContainerCustomStyle] as ViewStyle}
      isVisible={true}
      showHeader={false}
      enableSwipe={true}
      onModalHide={remove}
      onBackdropPress={remove}
      modalStyle={styles.ModalStyle}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ mass: 0.5 }}
    >
      {customComponent || <CustomBlurView style={styles.InnerContainer}>
        <CustomLottieView source={getToasterLottie(status)} autoPlay={true} style={styles.Lottie} loop={false} />
        <View style={[styles.Border, { backgroundColor: SnackbarStatusColor[status] }]} />
        <CustomFastText style={[styles.Message, messageStyle]}>{message}</CustomFastText>
        {actionButton ? <FooterButton key={`footer-button-snackbar-${id}`} close={remove} message={message} {...actionButton} /> : null}
      </CustomBlurView>
      }
    </SwipeModal>
  )
}
