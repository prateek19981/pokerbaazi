import React, { useCallback, useState } from 'react'
import { FlatList, Keyboard, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTextInput, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { Juspay } from '@services'
import { TransactionSuccessRate } from '@constants'

import { makeStyles } from './cashier-wallet-list.styles'

const ScreenId = 'Cashier.WalletsList'
const ITEM_HEIGHT = 56
interface CashierWalletsListProps {}

export const CashierWalletList: React.FunctionComponent<CashierWalletsListProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const [depositInProcess, setDepositProcessStatus] = useState(false)
  const { amount, depositCash, updateSelectedPaymentMethod, selectedPaymentMode, updateSelectedWallet, appliedDepositCode } = store.PaymentStore

  const isPayU = selectedPaymentMode === 'payu_seamless'
  const isJuspay = selectedPaymentMode === 'juspay'

  const juspay = Juspay.getInstance()

  const onDeposit = async (cb: (clientAuthToken, orderId) => void) => {
    setDepositProcessStatus(true)
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_REQUESTED, store.AuthStore, {
      clicked_item_text: 'Add Cash',
      selected_amount: amount,
      deposit_code: appliedDepositCode || ''
    })
    const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = await depositCash(ScreenId)
    if (clientTokenExpiry > +new Date() && orderId && cb && isJuspay) {
      await cb(clientAuthToken, orderId)
    }
    setDepositProcessStatus(false)
  }

  const onWalletPress = async (wallet) => {
    if (isPayU) updateSelectedWallet(wallet)
    updateSelectedPaymentMethod('wallet')
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore,
      {
        clicked_item_text: 'Search for Wallet',
        selected_amount: amount,
        payment_method: 'wallet',
        deposit_code: appliedDepositCode || ""

      }
    )
    await onDeposit(async (clientAuthToken, orderId) => {
      Keyboard.dismiss()
      return await juspay.wallet(orderId, clientAuthToken, wallet.code)
    })
  }

  const renderItem = useCallback(({ item }) => {
    const { name, transactionSuccessRate } = item
    return (
      <CustomTouchableOpacity style={styles.BankNameContainer} onPress={() => onWalletPress(item)}>
        <View style={styles.BankLabelContainer}>
          <CustomText style={styles.NameContainer}>{name}</CustomText>
          <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
        </View>
        {[TransactionSuccessRate.DOWN].includes(transactionSuccessRate) && (
          <View style={styles.NoteContainer}>
            <CustomText style={styles.NoteBold}>NOTE:</CustomText>
            <CustomText numberOfLines={2} style={styles.Note}>{`${name} is experiencing low success rate`}</CustomText>
          </View>
        )}
      </CustomTouchableOpacity>
    )
  }, [])

  const onChangeText = (text) => {
    store.PaymentStore.searchWallet(text)
  }

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Wallets'} />
      {depositInProcess && (
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
      )}
      <View style={styles.AddAmountContainer}>
        <CustomText style={styles.AddAmountText}>Amount to be added</CustomText>
        <CustomText style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
      </View>
      <View style={styles.SearchBoxContainer}>
        <CustomTextInput value={store.PaymentStore.searchedWalletText} style={styles.SearchInput} placeholder={'Search for Wallet'} placeholderTextColor={colors.palette.grey70} onChangeText={onChangeText} />
        <CustomTouchableOpacity onPress={store.PaymentStore.clearWalletSearch}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </CustomTouchableOpacity>
      </View>
      <FlatList
        data={store.PaymentStore.searchedWalletList}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
