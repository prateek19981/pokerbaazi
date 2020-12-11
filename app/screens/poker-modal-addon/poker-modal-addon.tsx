import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { PokerModalAddonProps } from './poker-modal-addon.props'
import { ActivityIndicator, Alert, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-addon.styles'
import { SwipeModal } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'

export const PokerModalAddon = memo(
  forwardRef((props: PokerModalAddonProps, ref) => {
    const { table } = props

    const store = useStores()
    const addOnModalRef = useRef(null)
    const balanceInputRef = useRef<TextInput>(null)
    const addOnInputRef = useRef<TextInput>(null)
    const loaderRef = useRef<View>(null)
    const mainContentRef = useRef<View>(null)

    const setAddOnData = useRef((data) => {
      balanceInputRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(data.balance)}` })
      addOnInputRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(data.addOnAmount)}  (${convertNumberToCommasKLC(data.addOnChips)} Chips)` })
    }).current

    const hide = () => {
      addOnModalRef.current.hide()
      table.setShowAddOn(false)
    }

    const addOn = async () => {
      await table.addOnChips()
      hide()
    }

    const show = (data) => {
      if (data.isAddOnAllowed) {
        addOnModalRef.current.show()
        setAddOnData(data)
      } else {
        hide()
        Alert.alert('Add On', data.message)
      }
    }

    useImperativeHandle(ref, () => ({ show, hide, }))

    return (
      <SwipeModal
        ref={addOnModalRef}
        onBackdropPress={hide}
        onModalHide={hide}
        showHeader={false}
        animationOffset={-200}
        containerStyle={styles.Modal}
      >

        {/* <View ref={loaderRef} style={styles.LoaderContainer}> */}
        {/*  <ActivityIndicator size={'large'}/> */}
        {/* </View> */}

        <View ref={mainContentRef} style={styles.Container}>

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

            <View style={styles.TopUpContainer}>
              <Text style={styles.TopUpText}>Add-on Cost:</Text>
              <TextInput
                ref={addOnInputRef}
                style={[styles.TopUpText, styles.BalanceChips]}
                editable={false}
                underlineColorAndroid={null}
              />
            </View>

            <View style={styles.TopUpButtonContainer}>
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.TopUpButton}
                onPress={addOn}
              >
                <Text style={styles.TopUpButtonText}>Add on</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>

      </SwipeModal>
    )
  }))
