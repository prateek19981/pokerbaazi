import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'

import { CustomLottieView, CustomText, CustomTouchableOpacity } from '@components'

import { InitialRabbitButtonData, PokerModalRabbitProps, RabbitButtonData } from './poker-modal-rabbit.props'
import { styles } from './poker-modal-rabbit.styles'
import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'
import { TRACK_EVENTS } from '@utils'
import LottieTapToReveal from './assets/tap-to-reveal.json'
import { View } from 'react-native'
import { useStores } from '@models'
import { parseBool } from '@baazi-games/js-common-utils'

export const PokerModalRabbit: React.FunctionComponent<PokerModalRabbitProps> = memo(forwardRef((props, ref) => {
  const { table } = props

  const store = useStores()

  const [rabbitButtonData, setRabbitButtonData] = useState<RabbitButtonData>(InitialRabbitButtonData)
  const timeoutRef = useRef(null)

  const show = useRef(() => {
    timeoutRef.current && clearTimeout(timeoutRef.current)
    const showTapEmoji = parseBool(store.PokerTables.rabbitTapEmoji)
    setRabbitButtonData({ visible: true, showTapEmoji })
    timeoutRef.current = setTimeout(hide, DURATION_BLOCKS.RABBIT_IDLE_TIMEOUT)
  }).current

  const hide = useRef(() => {
    setRabbitButtonData(InitialRabbitButtonData)
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onRabbitPress = useRef(() => {
    store.PokerTables.hideRabbitTapEmoji()
    table.c.fireAnimationEvent('table-rabbit-run', { eventName: TRACK_EVENTS.RABBIT_BUTTON_CLICKED })
    hide()
  }).current

  if (!rabbitButtonData.visible) {
    return null
  }

  return (
    <>
      <CustomTouchableOpacity style={styles.Container} onPress={onRabbitPress}>
        <CustomText style={styles.RabbitButtonText}>{'Rabbit'}</CustomText>
      </CustomTouchableOpacity>
      {rabbitButtonData.showTapEmoji
        ? <View style={styles.TapToRevealContainer} pointerEvents={'none'}>
            <CustomLottieView containerStyle={styles.TapLottieContainer}
              style={styles.TapLottie}
              source={LottieTapToReveal}
              autoPlay={true}
              loop={true} />
            <CustomText style={styles.TapText}>Tap to reveal card</CustomText>
          </View>
        : null}
    </>
  )
}))
