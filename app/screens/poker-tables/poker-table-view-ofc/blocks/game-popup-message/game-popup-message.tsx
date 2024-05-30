import React, { ForwardedRef, forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { FadeInDown } from 'react-native-reanimated'
import { styles } from './game-popup-message.styles'
import { CustomFastText } from '@components'
import { View } from 'react-native'

export interface GamePopupMessageRef {
  show: (message: string, autoHide?: boolean, hideTimeout?: number) => void
  hide: () => void
}

export interface GamePopupMessageProps {
  ref: GamePopupMessageRef
}

const GamePopupMessageComponent = forwardRef((props: GamePopupMessageProps, ref: ForwardedRef<GamePopupMessageRef>) => {

  const [message, setMessage] = useState<string>('')
  const timerRef = useRef(null)

  const hide = useCallback(() => {
    if (message || timerRef.current) {
      setMessage('')
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [message])

  const show = useRef((message: string, autoHide = true, hideTimeout = 2500) => {
    if (message) {
      setMessage(message)
      if (!timerRef.current && autoHide) {
        timerRef.current = setTimeout(hide, hideTimeout)
      }
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!message) return null

  return (
    <Reanimated.View style={styles.Container} entering={FadeInDown}>
      <View style={styles.MessageContainer}>
        <CustomFastText style={styles.Message} numberOfLines={3}>{message}</CustomFastText>
      </View>
    </Reanimated.View>
  )
})

export const GamePopupMessage = memo(GamePopupMessageComponent)
