import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-addon.styles'
import { SwipeModal } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'
import { SNACKBAR_STATUS, SnackbarDuration, SnackbarStatus } from '@constants'
import { PokerTableView } from '../../models/poker-tables/poker-table-view'
import { Sentry } from '@services'
import debounce from 'lodash/debounce'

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
      if (!addOnModalRef?.current) {
        Sentry.log(`Screen: poker-modal-addon, method: hide, ref: addOnModalRef, refValue: ${addOnModalRef}`)
      }
      addOnModalRef.current && addOnModalRef.current.hide()
    }

    const addOn = debounce(async () => {
      await table.c.addOnChips()
      hide()
    }, 500)

    const show = (data) => {
      if (data.isAddOnAllowed) {
        if (!addOnModalRef?.current) {
          Sentry.log(`Screen: poker-modal-addon, method: show, ref: addOnModalRef, refValue: ${addOnModalRef}`)
        }
        addOnModalRef.current && addOnModalRef.current.show()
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
          <View style={styles.Nodge} />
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

          <TouchableOpacity
            activeOpacity={0.6}
            style={styles.AddOnButton}
            onPress={addOn}
          >
            <Text style={styles.AddOnButtonText}>Add on</Text>
          </TouchableOpacity>

        </View>

      </SwipeModal>
    )
  }),
  () => true
)
