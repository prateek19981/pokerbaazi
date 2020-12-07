import React, { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef } from 'react'
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-addon.styles'
import { PokerModalAddonProps } from './poker-modal-addon.props'
import { useStores } from '@models'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'

export const PokerModalAddonComponent = memo(
  forwardRef((props: PokerModalAddonProps, ref) => {
    const { sendAddOnReq } = props

    const store = useStores()
    const addOnRef = useRef(null)
    const balanceInputRef = useRef<TextInput>(null)
    const addOnInputRef = useRef<TextInput>(null)
    const loaderRef = useRef<View>(null)
    const mainContentRef = useRef<View>(null)

    const addOnData = useRef({
      addOnAmount: 0,
      balance: 0,
      errorMessage: ''
    }).current

    const setTopUpData = useRef((addOnAmount: number, balance: number) => {
      addOnData.balance = balance
      addOnData.addOnAmount = addOnAmount

      balanceInputRef.current.setNativeProps({ text: `${balance}` })
      addOnInputRef.current.setNativeProps({ text: `${addOnAmount}` })
    }).current

    const onCloseModal = () => {
      store.PokerTables.setShowTopup(false)
    }

    useImperativeHandle(ref, () => ({
      show: addOnRef.current.show,
      hide: addOnRef.current.hide,
      setTopUpData
    }))

    return (
      <SwipeModal
        ref={addOnRef}
        onBackdropPress={onCloseModal}
        onModalHide={onCloseModal}
        showHeader={false}
        animationOffset={-200}
        containerStyle={styles.Modal}
      >
        <View ref={loaderRef} style={styles.LoaderContainer}><ActivityIndicator size={'large'}/></View>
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
              <TouchableOpacity activeOpacity={0.6} style={styles.TopUpButton} onPress={sendAddOnReq}>
                <Text style={styles.TopUpButtonText}>Rebuy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SwipeModal>
    )
  }))
