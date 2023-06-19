import React, { useCallback } from 'react'
import { FlatList, Keyboard, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTextInput, CustomTouchableOpacity, Icon, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { PaymentService } from '@services'
import { PaymentMethodSections, PaymentMethods, TransactionSuccessRate } from '@constants'

import { makeStyles } from './cashier-wallet-list.styles'
import { useDeposit } from '../cashier-add-cash-method/deposit-hook'

const ITEM_HEIGHT = 56
interface CashierWalletsListProps {}

export const CashierWalletList: React.FunctionComponent<CashierWalletsListProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { amount, filteredWalletList, selectedPaymentMode, appliedDepositCode } = store.PaymentStore
  const { paymentModesLowSuccessRate } = store.AppStaticConfigStore.cashierConfig
  const { depositInProcess, onDeposit } = useDeposit()

  const isPayU = selectedPaymentMode === 'payu_seamless'

  const onWalletPress = async (wallet) => {
    if (isPayU) store.PaymentStore.updateSelectedWallet(wallet)
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.WALLET)
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore,
      {
        clicked_item_text: wallet?.name || PaymentMethods.WALLET,
        selected_amount: amount,
        payment_method: PaymentMethods.WALLET,
        deposit_code: appliedDepositCode || ""

      }
    )
    await onDeposit(PaymentMethods.WALLET, async (clientAuthToken, orderId) => {
      Keyboard.dismiss()
      return await PaymentService.payWithWallet(orderId, clientAuthToken, wallet.code)
    })
  }

  const renderItem = useCallback(({ item }) => {
    const { name, transactionSuccessRate } = item
    const isDown = (
      transactionSuccessRate === TransactionSuccessRate.DOWN ||
      paymentModesLowSuccessRate.includes(PaymentMethodSections.WALLET) ||
      paymentModesLowSuccessRate.includes(item.code)
    )

    return (
      <CustomTouchableOpacity style={styles.BankNameContainer} onPress={() => onWalletPress(item)}>
        <View style={styles.BankLabelContainer}>
          <CustomText style={styles.NameContainer}>{name}</CustomText>
          <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
        </View>
        {isDown ? (
          <View style={styles.NoteContainer}>
            <CustomText style={styles.NoteBold}>NOTE:</CustomText>
            <CustomText numberOfLines={2} style={styles.Note}>{`${name} is experiencing low success rate`}</CustomText>
          </View>
        ) : null}
      </CustomTouchableOpacity>
    )
  }, [isDark])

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
        data={filteredWalletList}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
