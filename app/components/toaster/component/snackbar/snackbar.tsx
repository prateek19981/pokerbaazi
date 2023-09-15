import React, { useEffect, useRef } from 'react'
import { View } from 'react-native'

import { CustomLottieView, CustomText } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { AppHaptics, Device } from '@utils'
import { SnackbarStatus, SnackbarStatusColor, SnackbarStatusVibration } from '@constants'

import { ModalAnimation, ModalType, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { makeStyles } from './snackbar.style'
import { BlurView } from '@react-native-community/blur'

interface ToastProps {
  remove: FunctionType,
  message: string,
  duration: number,
  autoHide: boolean,
  status: SnackbarStatus
}

const getToasterLottie = (status: SnackbarStatus) => {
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

export const Snackbar = (props: ToastProps) => {
  const { status, message, remove, autoHide, duration } = props
  const store = useStores()
  const removeRef = useRef(null)
  removeRef.current = remove

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  useEffect(() => {
    if (store.PokerTables.isVibrationSelected) {
      AppHaptics.notificationAsync(SnackbarStatusVibration[status])
    }
    if (autoHide) {
      const id = setTimeout(() => removeRef.current(), duration)
      return () => clearTimeout(id)
    } else {
      return () => {}
    }
  }, [])

  const CustomBlurView = Device.isIOS ? BlurView : View

  return (
    <SwipeModal
      tag={'ToasterSnackbar'}
      slideDirection={'top'}
      backdropColor={colors.palette.transparent}
      containerStyle={styles.ModalContainerStyle}
      contentContainerStyle={{}}
      isVisible={true}
      showHeader={false}
      enableSwipe={true}
      onModalHide={() => remove}
      onBackdropPress={() => removeRef.current()}
      modalStyle={styles.ModalStyle}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ mass: 0.5 }}
    >
      <CustomBlurView style={[styles.Container, { borderColor: SnackbarStatusColor[status] }, Device.isAndroid && styles.ContainerAndroid]} pointerEvents={'none'}>
        <CustomLottieView source={getToasterLottie(status)} autoPlay={true} style={styles.Lottie} containerStyle={styles.LottieContainer} loop={true}/>
        <View style={[styles.Border, { backgroundColor: SnackbarStatusColor[status] }]} />
        <CustomText style={styles.Message}>{message}</CustomText>
      </CustomBlurView>
    </SwipeModal>
  )
}
