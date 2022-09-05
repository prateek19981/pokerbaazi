import React, { useCallback, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { FlatList, Keyboard, View } from 'react-native'

import { CustomText, CustomTextInput, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { Juspay } from '@services'
import { TransactionSuccessRate } from '@constants'

import { makeStyles } from './cashier-net-banking.styles'

const ScreenId = 'Cashier.NetBanking'
const ITEM_HEIGHT = 56
interface CashierNetBankingProps {}

export const CashierNetBanking: React.FunctionComponent<CashierNetBankingProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const juspay = Juspay.getInstance()

  const [depositInProcess, setDepositProcessStatus] = useState(false)
  const { amount, depositCash, updateSelectedPaymentMethod, selectedPaymentMode, updateSelectedNetBankingOption, appliedDepositCode } = store.PaymentStore

  const isPayU = selectedPaymentMode === 'payu_seamless'
  const isJuspay = selectedPaymentMode === 'juspay'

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

  const onNetBankingPress = async (bank) => {
    if (isPayU) updateSelectedNetBankingOption({ ...bank, code: bank.value })
    updateSelectedPaymentMethod('netbanking')
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore,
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
          <CustomText style={styles.NameContainer}>{label}</CustomText>
          <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
        </View>
        {[TransactionSuccessRate.DOWN].includes(transactionSuccessRate) && (
          <View style={styles.NoteContainer}>
            <CustomText style={styles.NoteBold}>NOTE:</CustomText>
            <CustomText numberOfLines={2} style={styles.Note}>{`${label} is experiencing low success rate`}</CustomText>
          </View>
        )}
      </CustomTouchableOpacity>
    )
  }, [])

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Net Banking'} />
      {depositInProcess && (
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
      )}
      <View style={styles.AddAmountContainer}>
        <CustomText style={styles.AddAmountText}>Amount to be added</CustomText>
        <CustomText style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
      </View>
      <View style={styles.SearchBoxContainer}>
        <CustomTextInput value={store.PaymentStore.searchedBankText} style={styles.SearchInput} placeholder={'Search for bank'} placeholderTextColor={colors.palette.grey70} onChangeText={store.PaymentStore.searchBank} />
        <CustomTouchableOpacity onPress={store.PaymentStore.clearBankSearch}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </CustomTouchableOpacity>
      </View>
      <FlatList
        data={store.PaymentStore.searchedBankList}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
