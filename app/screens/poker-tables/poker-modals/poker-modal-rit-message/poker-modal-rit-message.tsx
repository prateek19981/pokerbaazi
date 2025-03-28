import React, {forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { RitMessage, RitMessageRef } from './components/rit-message'
import { GAME_MESSAGES } from '@services'

export interface RitMessageData {
  id: number
  message: string
  time: number
  runId: number | null
}

export const InitailRitMessage = {
  id: 0,
  message: '',
  time: 0,
  runId: null
}

export interface PokerModalRitMessageRef {
  show: (id: number, text: string, time?: number, runId?: number) => Promise<void>
  hide: () => Promise<void>
}

export const PokerModalRitMessage = forwardRef((_props, ref: Ref<PokerModalRitMessageRef>) => {
  const messageRef = useRef<RitMessageRef>(null)
  const [messageData, setMessageData] = useState<RitMessageData>(InitailRitMessage)

  const show = async (id: number, text: string, time: number = 0, runId: number | null = null): Promise<void> => {
    if (messageData.message) {
      await messageRef.current?.hide()
    }
    setMessageData({ message: text, id, time, runId })
  }

  const hide = async (): Promise<void> => {
    if (messageData.id === GAME_MESSAGES.INTERACTIVE_RIT_DECIDED) return
    await messageRef.current?.hide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!messageData.message) return null

  return <RitMessage ref={messageRef} messageData={messageData} setMessageData={setMessageData} />
})

PokerModalRitMessage.displayName = 'PokerModalRitMessage'
