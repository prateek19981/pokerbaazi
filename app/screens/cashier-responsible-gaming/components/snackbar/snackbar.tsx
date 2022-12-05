import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomText, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './snackbar.styles'

interface SnackbarProps {}

const DEFAULT_MESSAGE = 'Something went wrong!'

export const Snackbar = memo(forwardRef((props: SnackbarProps, ref) => {
  const [isVisible, setIsVisible] = useState(false)
  const message = useRef(DEFAULT_MESSAGE)

  const setVisibility = useRef((bool, text = DEFAULT_MESSAGE) => {
    message.current = text
    setIsVisible(bool)
  }).current

  const onModalHide = () => { setIsVisible(false) }

  useImperativeHandle(ref, () => ({ setVisibility }))

  return (
    <SwipeModal
      tag={'CashierResponsibleGamingSnackbar'}
      slideDirection={'top'}
      backdropColor={colors.palette.transparent}
      containerStyle={styles.ModalContainerStyle}
      onBackdropPress={onModalHide}
      onModalHide={onModalHide}
      contentContainerStyle={{}}
      isVisible={isVisible}
      showHeader={false}
      enableSwipe={true}
      animationDuration={150}
    >
      <View style={styles.Container}>
        <CustomText style={styles.Message}>{message.current}</CustomText>
      </View>
    </SwipeModal>
  )
}))
