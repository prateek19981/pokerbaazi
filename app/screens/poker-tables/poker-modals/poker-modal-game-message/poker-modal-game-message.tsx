import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomImageBackground, CustomText } from '@components'
import { images } from '@utils'

import { styles } from './poker-modal-game-message.styles'

interface PokerModalGameMessageProps {}

export const PokerModalGameMessage = memo(forwardRef((props: PokerModalGameMessageProps, ref) => {
  const [showMessage, setShowMessage] = useState(false)
  const [message, setMessage] = useState('')

  const show = useRef((data) => {
    setShowMessage(true)
    setMessage(data.message)
  }).current

  const hide = useRef(() => {
    setShowMessage(false)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!showMessage) {
    return null
  }
  return (
    <View style={styles.Container}>
      <CustomImageBackground source={images['image_message_bg']} style={styles.MessageBG} >
      <CustomText style={styles.Message}>{message}</CustomText>
      </CustomImageBackground>
    </View>
  )
}))
