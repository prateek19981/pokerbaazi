import React, { ForwardedRef, forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { FadeInDown } from 'react-native-reanimated'
import { styles } from './game-popup-message.styles'
import { CustomFastText } from '@components'

export interface GamePopupMessageRef {
  show: (message: string, autoHide?: boolean) => void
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

  const show = useRef((message: string, autoHide = true) => {
    if (message) {
      setMessage(message)
      if (!timerRef.current && autoHide) {
        timerRef.current = setTimeout(hide, 2500)
      }
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!message) return null

  return (
    <Reanimated.View style={styles.Container} entering={FadeInDown}>
      <CustomFastText style={styles.Message}>{message}</CustomFastText>
    </Reanimated.View>
  )
})

export const GamePopupMessage = memo(GamePopupMessageComponent)
