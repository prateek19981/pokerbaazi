import React, { forwardRef, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'

import { GameMessage } from '@components'
import { View } from 'react-native'
import { styles } from './modal-info-ofc.styles'

const DEFAULT_HIDE_TIME = 4000

export interface ModalInfoOFCInterface {
  isVisible: boolean
  title: string
  message: string
  hideMessage: boolean
  time: number
}

export interface ModalInfoOFCRef {
  show: (data: ModalInfoOFCInterface) => void
  hide: () => void
}
interface ModalInfoOFCProps {
  ref: ModalInfoOFCRef
}

export const InitialMessageData: ModalInfoOFCInterface = {
  title: '',
  message: '',
  isVisible: false,
  hideMessage: true,
  time: DEFAULT_HIDE_TIME
}

export const ModalInfoOFC = forwardRef((props: ModalInfoOFCProps, ref: Ref<ModalInfoOFCRef>) => {
  const autoHideRef = useRef(null)
  const [messageData, setMessageData] = useState<ModalInfoOFCInterface>(InitialMessageData)
  const messageDataRef = useRef<ModalInfoOFCInterface>(InitialMessageData)

  const hide = useRef(() => {
    if (messageDataRef.current.isVisible) {
      setMessageData(InitialMessageData)
      messageDataRef.current = InitialMessageData
      clearTimeout(autoHideRef.current)
    }
  }).current

  const handleAutoHide = useRef(() => {
    if (messageDataRef.current?.hideMessage && messageDataRef.current?.time) {
      clearTimeout(autoHideRef.current)
      autoHideRef.current = setTimeout(() => {
        hide()
      }, messageDataRef.current.time)
    }
  }).current

  const show = useRef((data: ModalInfoOFCInterface) => {
    if (data?.message) {
      const putData: ModalInfoOFCInterface = {
        isVisible: true,
        title: data.title || '',
        message: data.message,
        hideMessage: Boolean(data.hideMessage),
        time: data.time ?? DEFAULT_HIDE_TIME
      }

      messageDataRef.current = putData
      setMessageData(putData)
      handleAutoHide()
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  useEffect(() => () => {
    clearTimeout(autoHideRef.current)
  }, [])

  if (!messageData.isVisible) {
    return null
  }

  return (
    <View style={styles.Container}>
      <GameMessage
        message={messageData.message}
        title={messageData.title}
        onMessagePress={messageData.hideMessage && hide}
      />
    </View>
  )
})
