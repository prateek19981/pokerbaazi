import { Text, TouchableOpacity, View } from 'react-native'
import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { styles } from './poker-modal-add-on-action.styles'

interface PokerModalAddOnActionProps {
  table: any
}

export const PokerModalAddOnAction = memo(forwardRef((props: PokerModalAddOnActionProps, ref) => {
  const { table } = props
  const addOnButtonRef = useRef<TouchableOpacity>(null)

  const getUserAddOnAvailability = async () => {
    await table.getUserAddOnAvailability()
  }

  const show = useRef((data) => {
    addOnButtonRef.current && addOnButtonRef.current.setNativeProps({ display: 'flex' })
  }).current

  const hide = useRef(() => {
    addOnButtonRef.current && addOnButtonRef.current.setNativeProps({ display: 'none' })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <View style={styles.AddOnButtonContainer} pointerEvents={'box-none'}>
      <TouchableOpacity ref={addOnButtonRef} activeOpacity={0.6} style={styles.AddOnButton} onPress={getUserAddOnAvailability}>
        <Text style={styles.AddOnButtonText}>Add on</Text>
      </TouchableOpacity>
    </View>
  )
}),
() => true
)
