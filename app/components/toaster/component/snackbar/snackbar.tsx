import React, { useEffect, useRef } from 'react'
import { Text, View } from 'react-native'

import { colors } from '@theme'
import { useStores } from '@models'
import { AppHaptics } from '@utils'
import { SwipeModal } from '../../../swipe-modal'

import { SnackbarStatus, SnackbarStatusColor } from '../../constants'
import { styles } from './snackbar.style'

interface ToastProps {
  remove: Function,
  message: string,
  duration: number,
  autoHide: boolean,
  status: SnackbarStatus
}

export const Snackbar = (props: ToastProps) => {
  const store = useStores()
  const removeRef = useRef(null)
  removeRef.current = props.remove

  useEffect(() => {
    (async () => {
      if (store.PokerTables.isVibrationSelected) {
        await AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
      }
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
