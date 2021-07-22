import { Text, TouchableOpacity } from 'react-native'
import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { styles } from './poker-modal-add-on-action.styles'
import { PokerTableView } from '../../models/poker-tables/poker-table-view'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import debounce from 'lodash/debounce'

interface PokerModalAddOnActionProps {
  table: PokerTableView
}

export const PokerModalAddOnAction = memo(forwardRef((props: PokerModalAddOnActionProps, ref) => {
  const { table } = props

  const gameState = useGameState(table?.roomId)

  const addOnButtonRef = useRef<TouchableOpacity>(null)

  const getUserAddOnAvailability = debounce(async () => {
    await table.c.getUserAddOnAvailability(gameState.state?.userSeatId)
  }, 500)

  const show = useRef(() => {
    addOnButtonRef.current && addOnButtonRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
  }).current

  const hide = useRef(() => {
    addOnButtonRef.current && addOnButtonRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <TouchableOpacity ref={addOnButtonRef} activeOpacity={0.6} style={styles.AddOnButton} onPress={getUserAddOnAvailability}>
      <Text style={styles.AddOnButtonText}>Add on</Text>
    </TouchableOpacity>
  )
}),
() => true
)
