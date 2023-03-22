import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'

import { CustomText, CustomTextInput, CustomTouchableOpacity, SwipeModal } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'
import { SNACKBAR_STATUS, ToasterPriority } from '@constants'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

import { styles } from './poker-modal-addon.styles'

interface PokerModalAddonProps {
  table: PokerTableView
}

export const PokerModalAddon = memo(
  forwardRef((props: PokerModalAddonProps, ref) => {
    const { table } = props

    const store = useStores()
    const addOnModalRef = useRef(null)
    const balanceInputRef = useRef(null)
    const addOnInputRef = useRef(null)

    const setAddOnData = useRef((data) => {
      balanceInputRef.current?.setNativeProps({ text: `${convertNumberToCommasKLC(data.balance)}` })
      addOnInputRef.current?.setNativeProps({ text: `${convertNumberToCommasKLC(data.addOnAmount)}  (${convertNumberToCommasKLC(data.addOnChips)} Chips)` })
    }).current

    const hide = () => {
      addOnModalRef.current?.hide()
    }

    const addOn = async () => {
      await table.c.addOnChips()
      hide()
    }

    const show = (data) => {
      if (data.isAddOnAllowed) {
        addOnModalRef.current?.show()
        setAddOnData(data)
      } else {
        hide()
        store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.REQUESTED, error: `${data.message}` }, { translate: false, priority: ToasterPriority.HIGH })
      }
    }

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <SwipeModal
        tag={'PokerModalAddon'}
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
          <CustomText style={styles.Title}>Add-on</CustomText>
        </View>

        <View style={styles.Container}>

          <View style={styles.BalanceContainer}>
            <CustomText style={styles.Balance}>Balance : </CustomText>
            <CustomTextInput
              ref={balanceInputRef}
              style={[styles.Balance, styles.BalanceValue]}
              editable={false}
              underlineColorAndroid={null}
            />
          </View>

          <View style={styles.AddOnContainer}>
            <CustomText style={styles.AddOnText}>Add-on Cost: </CustomText>
            <CustomTextInput
              ref={addOnInputRef}
              style={[styles.AddOnText, styles.BalanceChips]}
              editable={false}
              underlineColorAndroid={null}
            />
          </View>

          <CustomTouchableOpacity style={styles.AddOnButton} onPress={addOn}>
            <CustomText style={styles.AddOnButtonText}>Add on</CustomText>
          </CustomTouchableOpacity>

        </View>

      </SwipeModal>
    )
  }),
  () => true
)
