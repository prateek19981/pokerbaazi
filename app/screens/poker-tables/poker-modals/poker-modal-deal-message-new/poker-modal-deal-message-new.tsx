import { GameMessage } from '@components'
import { customClearTimeout } from '@utils'
import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { styles } from './poker-modal-deal-message-new.styles'
import { Lotties } from '@assets'

const AUTO_HIDE_TIME = 5000

export interface PokerModalDealMessageNewRef {
  hide: () => void
  show: (message: string) => void
}

export const PokerModalDealMessageNew = memo(forwardRef((_props, ref: ForwardedRef<PokerModalDealMessageNewRef>) => {
  const [dealMessage, setDealMessage] = useState<string>('')
  const timerRef = useRef<Timeout>(null)

  const resetTimer = useRef(() => {
    customClearTimeout(timerRef.current)
  }).current

  const hide = useRef(() => {
    setDealMessage('')
    resetTimer()
  }).current

  const show = useRef((message: string) => {
    setDealMessage(message)
    resetTimer()
    timerRef.current = setTimeout(() => {
      hide()
    }, AUTO_HIDE_TIME)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!dealMessage) {
    return null
  }

  return (
    <View style={styles.Container}>
      <GameMessage
        heroLottieSource={Lotties.TourneyMessagesDealMaking}
        countDown={0}
        showLoader={false}
        message={dealMessage}
        title={'Deal Result'}
        onClosePress={hide}
      />
    </View>
  )
}))

PokerModalDealMessageNew.displayName = 'PokerModalDealMessageNew'
