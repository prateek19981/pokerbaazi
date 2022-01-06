import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import debounce from 'lodash/debounce'

import { SwipeModal } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'
import { SNACKBAR_STATUS } from '@constants'
import { config } from '@config'

import { styles } from './poker-modal-addon.styles'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

interface PokerModalAddonProps {
  table: PokerTableView
}

export const PokerModalAddon = memo(
  forwardRef((props: PokerModalAddonProps, ref) => {
    const { table } = props

    const store = useStores()
    const addOnModalRef = useRef(null)
    const balanceInputRef = useRef<TextInput>(null)
    const addOnInputRef = useRef<TextInput>(null)

    const setAddOnData = useRef((data) => {
      balanceInputRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(data.balance)}` })
      addOnInputRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(data.addOnAmount)}  (${convertNumberToCommasKLC(data.addOnChips)} Chips)` })
    }).current

    const hide = () => {
      addOnModalRef?.current && addOnModalRef.current.hide()
    }

    const addOn = debounce(async () => {
      await table.c.addOnChips()
      hide()
    }, 500)

    const show = (data) => {
      if (data.isAddOnAllowed) {
        addOnModalRef?.current && addOnModalRef.current.show()
        setAddOnData(data)
      } else {
        hide()
        store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.REQUESTED, error: `${data.message}` }, { translate: false })
      }
    }

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <SwipeModal
        ref={addOnModalRef}
        onBackdropPress={hide}
        onModalHide={hide}
        showHeader={false}
        animationOffset={-200}
        containerStyle={styles.Modal}
        modalStyle={styles.ModalStyle}
        contentContainerStyle={styles.Container}
      >

        <View style={styles.Header}>
          <View style={styles.Bar} />
          <Text style={styles.Title}>Add-on</Text>
        </View>

        <View style={styles.Container}>

          <View style={styles.BalanceContainer}>
            <Text style={styles.Balance}>Balance : </Text>
            <TextInput
              ref={balanceInputRef}
              style={[styles.Balance, styles.BalanceValue]}
              editable={false}
              underlineColorAndroid={null}
            />
          </View>

          <View style={styles.AddOnContainer}>
            <Text style={styles.AddOnText}>Add-on Cost: </Text>
            <TextInput
              ref={addOnInputRef}
              style={[styles.AddOnText, styles.BalanceChips]}
              editable={false}
              underlineColorAndroid={null}
            />
          </View>

          <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} style={styles.AddOnButton} onPress={addOn}>
            <Text style={styles.AddOnButtonText}>Add on</Text>
          </TouchableOpacity>

        </View>

      </SwipeModal>
    )
  }),
  () => true
)
