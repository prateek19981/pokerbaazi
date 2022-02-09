import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text } from 'react-native'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { useGameState } from '../../poker-table-main/poker-table-main-state'

import { styles } from './poker-modal-add-on-action.styles'
import { CustomTouchableOpacity } from '@components'

interface PokerModalAddOnActionProps {
  table: PokerTableView
}

export const PokerModalAddOnAction = memo(forwardRef((props: PokerModalAddOnActionProps, ref) => {
  const { table } = props

  const gameState = useGameState(table?.roomId)

  const addOnButtonRef = useRef<any>(null)

  const getUserAddOnAvailability = async () => {
    await table.c.getUserAddOnAvailability(gameState.state?.userSeatId)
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
      <Text style={styles.AddOnButtonText}>Add on</Text>
    </CustomTouchableOpacity>
  )
}),
() => true
)
