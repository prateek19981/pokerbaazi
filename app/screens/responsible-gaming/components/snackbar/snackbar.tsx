import { forwardRef, FunctionComponent, memo, useImperativeHandle, useRef, useState } from 'react'
import { colors } from '@theme'
import { Text, View } from 'react-native'
import { Device } from '@utils'
import { SwipeModal } from '@components'
import * as React from 'react'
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
        <Text style={styles.Message}>{message.current}</Text>
      </View>
    </SwipeModal>
  )
}))
