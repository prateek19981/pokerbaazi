import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'

import { CustomText, CustomTouchableOpacity } from '@components'

import { PokerModalRabbitProps } from './poker-modal-rabbit.props'
import { styles } from './poker-modal-rabbit.styles'
import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'
import { TRACK_EVENTS } from '@utils'

export const PokerModalRabbit: React.FunctionComponent<PokerModalRabbitProps> = memo(forwardRef((props, ref) => {
  const { table } = props

  const [showRabbitButton, setRabbitButtonVisibility] = useState(false)
  const timeoutRef = useRef(null)

  const show = useRef(() => {
    timeoutRef.current && clearTimeout(timeoutRef.current)
    setRabbitButtonVisibility(true)
    timeoutRef.current = setTimeout(hide, DURATION_BLOCKS.RABBIT_IDLE_TIMEOUT)
  }).current

  const hide = useRef(() => {
    setRabbitButtonVisibility(false)
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onRabbitPress = useRef(() => {
    table.c.fireAnimationEvent('table-rabbit-run', { eventName: TRACK_EVENTS.RABBIT_BUTTON_CLICKED })
    hide()
  }).current

  if (!showRabbitButton) {
    return null
  }

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onRabbitPress}>
      <CustomText style={styles.RabbitButtonText}>{'Rabbit'}</CustomText>
    </CustomTouchableOpacity>
  )
}))
