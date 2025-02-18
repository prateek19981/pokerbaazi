import { CustomFastText, CustomImage, CustomTouchableOpacity, GameMessage, Icon } from '@components'
import { colors } from '@theme'
import { images } from '@utils'
import React, { ForwardedRef, forwardRef, JSX, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { styles } from './poker-modal-deal-message-new.styles'

const AUTO_HIDE_TIME = 3000

export interface PokerModalDealMessageNewRef {
  hide: () => void
  show: (message: string) => void
}

export const PokerModalDealMessageNew = memo(forwardRef((_props, ref: ForwardedRef<PokerModalDealMessageNewRef>) => {
  const [dealMessage, setDealMessage] = useState<string>('')
  const timerRef = useRef<Timeout>(null)

  const resetTimer = useRef(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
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

  const TitleComponent = (): JSX.Element => (
    <View style={styles.HeaderTextContainer}>
      <CustomImage source={images.image_deal_icon} style={styles.HeaderIcon} />
      <CustomFastText style={styles.HeaderText}>{'Deal Result'}</CustomFastText>
      <CustomTouchableOpacity style={styles.CrossTouchable} onPress={hide}>
        <View style={styles.CrossIcon}>
          <Icon name={'header-cross'} size={20} color={colors.palette.blue3B} />
        </View>
      </CustomTouchableOpacity>
    </View>
  )

  if (!dealMessage) {
    return null
  }

  return (
    <View style={styles.Container}>
      <GameMessage countDown={0} showLoader={false} message={dealMessage} title={'Deal Result'} TitleComponent={TitleComponent} />
    </View>
  )
}))

PokerModalDealMessageNew.displayName = 'PokerModalDealMessageNew'
