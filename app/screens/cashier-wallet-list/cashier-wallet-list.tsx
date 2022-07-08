import React, { useCallback, useState } from 'react'
import { FlatList, Keyboard, Text, TextInput, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { Icon, useTheme } from '@theme'
import { Juspay } from '@services'

import { makeStyles } from './cashier-wallet-list.styles'
import { TransactionSuccessRate } from '@constants'

const ScreenId = 'Cashier.WalletsList'
const ITEM_HEIGHT = 56
interface CashierWalletsListProps {}

export const CashierWalletList: React.FunctionComponent<CashierWalletsListProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const [depositInProcess, setDepositProcessStatus] = useState(false)
  const { amount, paymentMethods, depositCash, updateSelectedPaymentMethod, selectedPaymentMode, updateSelectedWallet, appliedDepositCode } = rootStore.PaymentStore
  const { walletStore } = paymentMethods

  const isPayU = selectedPaymentMode === 'payu_seamless'
  const isJuspay = selectedPaymentMode === 'juspay'

  const juspay = Juspay.getInstance()

  const onDeposit = async (cb: (clientAuthToken, orderId) => void) => {
    setDepositProcessStatus(true)
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_REQUESTED, rootStore.AuthStore, {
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
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, rootStore.AuthStore,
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
          <Text style={styles.NameContainer}>{name}</Text>
          <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
        </View>
        {[TransactionSuccessRate.DOWN].includes(transactionSuccessRate) && (
          <View style={styles.NoteContainer}>
            <Text style={styles.NoteBold}>NOTE:</Text>
            <Text numberOfLines={2} style={styles.Note}>{`${name} is experiencing low success rate`}</Text>
          </View>
        )}
      </CustomTouchableOpacity>
    )
  }, [])

  const onChangeText = (text) => {
    walletStore.searchWallet(text)
  }

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Wallets'} />
      {depositInProcess && (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
      )}
      <View style={styles.AddAmountContainer}>
        <Text style={styles.AddAmountText}>Amount to be added</Text>
        <Text style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, false, true)}</Text>
      </View>
      <View style={styles.SearchBoxContainer}>
        <TextInput value={walletStore.searchedText} style={styles.SearchInput} placeholder={'Search for Wallet'} placeholderTextColor={colors.palette.grey70} onChangeText={onChangeText} />
        <CustomTouchableOpacity onPress={walletStore.clearWalletSearch}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </CustomTouchableOpacity>
      </View>
      <FlatList
        data={walletStore.searchedWalletList()}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
