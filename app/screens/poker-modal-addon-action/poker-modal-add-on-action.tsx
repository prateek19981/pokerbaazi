import { Text, TouchableOpacity } from 'react-native'
import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { styles } from './poker-modal-add-on-action.styles'
import { PokerTableView } from '../../models/poker-tables/poker-table-view'
import { useGameState } from '../poker-table-main/poker-table-main-state'

interface PokerModalAddOnActionProps {
  table: PokerTableView
  tableIndex: number
}

export const PokerModalAddOnAction = memo(forwardRef((props: PokerModalAddOnActionProps, ref) => {
  const { table, tableIndex } = props

  const gameState = useGameState(tableIndex)

  const addOnButtonRef = useRef<TouchableOpacity>(null)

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
    // <View style={styles.AddOnButtonContainer} pointerEvents={'box-none'}>
    <TouchableOpacity ref={addOnButtonRef} activeOpacity={0.6} style={styles.AddOnButton} onPress={getUserAddOnAvailability}>
      <Text style={styles.AddOnButtonText}>Add on</Text>
    </TouchableOpacity>
    // </View>
  )
}),
() => true
)
