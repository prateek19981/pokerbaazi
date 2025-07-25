import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { InteractiveMessage, InteractiveMessageRef } from './components/interactive-message'
import { GAME_MESSAGES } from '@services'

export interface InteractiveMessageData {
  id: number
  message: string
  runId?: number | null
  time: number
}

export const InitialInteractiveMessage = {
  id: 0,
  message: '',
  time: 0,
  runId: null
}

export interface PokerModalInteractiveMessageRef {
  show: (id: number, text: string, time?: number, runId?: number) => void
  hide: () => void
}

export const PokerModalInteractiveMessage = forwardRef((_props, ref: Ref<PokerModalInteractiveMessageRef>) => {
  const messageRef = useRef<InteractiveMessageRef>(null)
  const [messageData, setMessageData] = useState<InteractiveMessageData>(InitialInteractiveMessage)
  const show = (id: number, text: string, time: number = 0, runId: number | null = null): void => {
    // if (messageData.message) {
    //   messageRef.current?.hide()
    // }
    setMessageData({ message: text, id, time, runId })
  }

  const hide = (): void => {
    if (messageData.id === GAME_MESSAGES.INTERACTIVE_RIT_DECIDED) return
    messageRef.current?.hide()
    setMessageData(InitialInteractiveMessage)
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!messageData.message) return null

  return <InteractiveMessage ref={messageRef} messageData={messageData} setMessageData={setMessageData} />
})

PokerModalInteractiveMessage.displayName = 'PokerModalInteractiveMessage'
