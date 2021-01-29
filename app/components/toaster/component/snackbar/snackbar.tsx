import React, { useEffect, useRef } from 'react'
import { colors } from '@theme'
import { Text, View } from 'react-native'
import { Device } from '@utils'
import { SwipeModal } from '../../../swipe-modal/swipe-modal'
import { SnackbarStatus, SnackbarStatusColor } from '../../constants'
import { prop } from 'ramda'
import { styles } from './snackbar.style'
import * as Haptics from 'expo-haptics'

interface ToastProps {
  remove: Function,
  message: string,
  duration: number,
  autoHide: boolean,
  status: SnackbarStatus
}

export function Snackbar(props: ToastProps) {
  const removeRef = useRef(null)
  removeRef.current = props.remove

  useEffect(() => {
    (async () => {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
    })()
    if (props.autoHide) {
      const id = setTimeout(() => removeRef.current(), props.duration)
      return () => clearTimeout(id)
    } else {
      return () => {}
    }
  }, [])

  return (
    <SwipeModal
      slideDirection={'top'}
      backdropColor={colors.palette.transparent}
      containerStyle={styles.ModalContainerStyle}
      contentContainerStyle={{}}
      isVisible={true}
      showHeader={false}
      enableSwipe={true}
      onModalHide={() => props.remove}
      onBackdropPress={() => {
        removeRef.current()
      }}
      modalStyle={styles.ModalStyle}
      animationDuration={150}
    >
      <View style={[styles.Container, { backgroundColor: SnackbarStatusColor[props.status] }]}>
        <Text style={styles.Message}>{props.message}</Text>
      </View>
    </SwipeModal>
  )
}
