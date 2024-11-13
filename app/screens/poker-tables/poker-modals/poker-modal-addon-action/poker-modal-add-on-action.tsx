import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'

import { CustomText, CustomTouchableOpacity } from '@components'
import { PokerTableType } from '@models'

import { styles } from './poker-modal-add-on-action.styles'

interface PokerModalAddOnActionProps {
  table: PokerTableType
}

export const PokerModalAddOnAction = memo(forwardRef((props: PokerModalAddOnActionProps, ref) => {
  const { table } = props

  const gameState = table?.c?.gameState

  const addOnButtonRef = useRef<any>(null)

  const getUserAddOnAvailability = async () => {
    await table.c.getUserAddOnAvailability(gameState?.userSeatId)
  }

  const show = useRef(() => {
    addOnButtonRef.current && addOnButtonRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
  }).current

  const hide = useRef(() => {
    addOnButtonRef.current && addOnButtonRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <CustomTouchableOpacity ref={addOnButtonRef} style={styles.AddOnButton} onPress={getUserAddOnAvailability}>
      <CustomText style={styles.AddOnButtonText}>Add on</CustomText>
    </CustomTouchableOpacity>
  )
}),
() => true
)

PokerModalAddOnAction.displayName = 'PokerModalAddOnAction'