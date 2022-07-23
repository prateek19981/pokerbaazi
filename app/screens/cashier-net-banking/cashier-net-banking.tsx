import React, { useCallback, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { FlatList, Keyboard, Text, TextInput, View } from 'react-native'

import { CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { Juspay } from '@services'

import { makeStyles } from './cashier-net-banking.styles'
import { TransactionSuccessRate } from '@constants'

const ScreenId = 'Cashier.NetBanking'
const ITEM_HEIGHT = 56
interface CashierNetBankingProps {}

export const CashierNetBanking: React.FunctionComponent<CashierNetBankingProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const juspay = Juspay.getInstance()

  const [depositInProcess, setDepositProcessStatus] = useState(false)
  const { amount, paymentMethods, depositCash, updateSelectedPaymentMethod, selectedPaymentMode, updateSelectedNetBankingOption, appliedDepositCode } = rootStore.PaymentStore
  const { netBankingStore } = paymentMethods

  const isPayU = selectedPaymentMode === 'payu_seamless'
  const isJuspay = selectedPaymentMode === 'juspay'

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

  const onNetBankingPress = async (bank) => {
    if (isPayU) updateSelectedNetBankingOption({ ...bank, code: bank.value })
    updateSelectedPaymentMethod('netbanking')
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, rootStore.AuthStore,
      {
        clicked_item_text: bank.label,
        selected_amount: amount,
        payment_method: 'netbanking',
        deposit_code: appliedDepositCode || ""
      }
    )
    await onDeposit(async (clientAuthToken, orderId) => {
      Keyboard.dismiss()
      return await juspay.netBanking(orderId, clientAuthToken, bank.value)
    })
  }

  const renderItem = useCallback(({ item }) => {
    const { label, transactionSuccessRate } = item
    return (
      <CustomTouchableOpacity style={styles.BankNameContainer} onPress={() => onNetBankingPress(item)}>
        <View style={styles.BankLabelContainer}>
          <Text style={styles.NameContainer}>{label}</Text>
          <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
        </View>
        {[TransactionSuccessRate.DOWN].includes(transactionSuccessRate) && (
          <View style={styles.NoteContainer}>
            <Text style={styles.NoteBold}>NOTE:</Text>
            <Text numberOfLines={2} style={styles.Note}>{`${label} is experiencing low success rate`}</Text>
          </View>
        )}
      </CustomTouchableOpacity>
    )
  }, [])

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  const onChangeText = (text) => {
    netBankingStore.searhBank(text)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Net Banking'} />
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
        <TextInput value={netBankingStore.searchedText} style={styles.SearchInput} placeholder={'Search for bank'} placeholderTextColor={colors.palette.grey70} onChangeText={onChangeText} />
        <CustomTouchableOpacity onPress={netBankingStore.clearBankSearch}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </CustomTouchableOpacity>
      </View>
      <FlatList
        data={netBankingStore.searchedBankList()}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
