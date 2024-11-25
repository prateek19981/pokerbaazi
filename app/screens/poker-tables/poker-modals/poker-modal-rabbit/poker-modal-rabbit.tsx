import { parseBool } from '@baazi-games/js-common-utils'

import { CustomFastText, CustomLottieView, CustomTouchableOpacity } from '@components'
import { PokerTableType, useStores } from '@models'
import React, { FC, forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'
import LottieTapToReveal from './assets/tap-to-reveal.json'

import { styles } from './poker-modal-rabbit.styles'

export interface PokerModalRabbitRef {
  show: () => void
  hide: () => void
}

interface PokerModalRabbitProps {
  ref: Ref<PokerModalRabbitRef>
  table: PokerTableType
}

interface RabbitButtonData {
  visible: boolean
  showTapEmoji: boolean
}

const InitialRabbitButtonData: RabbitButtonData = {
  visible: false,
  showTapEmoji: false
}

export const PokerModalRabbit: FC<PokerModalRabbitProps> = memo(forwardRef((props, ref: Ref<PokerModalRabbitRef>) => {
  const { table } = props

  const store = useStores()

  const [rabbitButtonData, setRabbitButtonData] = useState<RabbitButtonData>(InitialRabbitButtonData)
  const timeoutRef = useRef<Timeout>(null)

  const hide = useRef(() => {
    setRabbitButtonData(InitialRabbitButtonData)
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }).current

  const show = useRef(() => {
    timeoutRef.current && clearTimeout(timeoutRef.current)
    const showTapEmoji = parseBool(store.PokerTables.rabbitTapEmoji)
    setRabbitButtonData({ visible: true, showTapEmoji })
    timeoutRef.current = setTimeout(hide, DURATION_BLOCKS.RABBIT_IDLE_TIMEOUT)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onRabbitPress = useRef(() => {
    store.PokerTables.hideRabbitTapEmoji()
    table?.c?.rabbitRunCardsRequest()
  }).current

  if (!rabbitButtonData.visible) {
    return null
  }

  return (
    <>
      <CustomTouchableOpacity style={styles.Container} onPress={onRabbitPress}>
        <CustomFastText style={styles.RabbitButtonText}>{'Rabbit'}</CustomFastText>
      </CustomTouchableOpacity>
      {rabbitButtonData.showTapEmoji
        ? (
          <View style={styles.TapToRevealContainer} pointerEvents={'none'}>
            <CustomLottieView style={styles.TapLottie} source={LottieTapToReveal} autoPlay={true} loop={true} />
            <CustomFastText style={styles.TapText}>Tap to reveal card</CustomFastText>
          </View>
        )
        : null}
    </>
  )
}))

PokerModalRabbit.displayName = 'PokerModalRabbit'
