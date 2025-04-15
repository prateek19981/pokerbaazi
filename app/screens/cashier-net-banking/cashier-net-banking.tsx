import React, { useCallback, useMemo, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { FlatList, Keyboard, View } from 'react-native'
import {
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  TotalAmountBottomSheet,
  LoadProgress,
  ScreenHeader,
  ProcessingFeeStrip,
  TotalAmountBottomSheetGst,
  CustomFastText
} from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { PaymentService } from '@services'
import {
  BottomSpace,
  PaymentMethodModes,
  PaymentMethods,
  PaymentMethodSections,
  TransactionSuccessRate,
  getBlockedOptions,
  getFluctuateOptions
} from '@constants'

import { makeStyles } from './cashier-net-banking.styles'
import { useDeposit } from '../cashier-add-cash-method/deposit-hook'
import { SVGS } from '@assets'
import { BreakupInfoModal, PayOption } from '../cashier-add-cash-method/components'
const ITEM_HEIGHT = 56

export const CashierNetBanking: React.FunctionComponent = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { amount, filteredBankList, selectedPaymentMode, appliedDepositCode, recommendedNetBankingList, gstApplicableOnDeposit, aicMembershipDepositAmount } = store.PaymentStore
  const { paymentModesLowSuccessRate, disableDownMethods } = store.AppStaticConfigStore.cashierConfig
  const { depositInProcess, onDeposit } = useDeposit()
  const [selectedBank, setSelectedBank] = useState(null)
  const [bottomSpace, setBottomSpace] = useState<BottomSpace>(BottomSpace.SheetClosed)

  const [showDepositBreakupModal, setShowDepositBreakupModal] = useState(false)
  const showDepositButton = !!(selectedBank) && !showDepositBreakupModal
  const isPayU = selectedPaymentMode === 'payu_seamless'

  const evaluateBottomSpace = useMemo(() => {
    switch (bottomSpace) {
      case BottomSpace.SheetClosed: return styles.BottomSpaceSheetClosed
      case BottomSpace.SheetOpenAllBreakupClosed: return gstApplicableOnDeposit ? styles.BottomSpaceSheetOpenAllBreakupClosedWithGst : styles.BottomSpaceSheetOpenAllBreakupClosed
      case BottomSpace.SheetOpenOnlyProcessingBreakupClosed: return gstApplicableOnDeposit ? styles.BottomSpaceSheetOpenOnlyProcessingBreakupClosedWithGst : styles.BottomSpaceSheetOpenOnlyProcessingBreakupClosed
      case BottomSpace.SheetAllOpen: return gstApplicableOnDeposit ? styles.BottomSpaceSheetAllOpenWithGst : styles.BottomSpaceSheetAllOpen
      default: return styles.BottomSpaceSheetAllOpen
    }
  }, [bottomSpace, gstApplicableOnDeposit])

  const onNetBankingPress = (bank): void => {
    setSelectedBank((previousSelectedBank) => ((previousSelectedBank && previousSelectedBank?.code === bank?.code) ? null : bank))
  }

  const handleDeposit = async (): Promise<void> => {
    const bank = selectedBank
    if (isPayU) store.PaymentStore.updateSelectedNetBankingOption({ ...bank, code: bank.value })
    store.PaymentStore.updateSelectedPaymentMethod('netbanking')
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: bank.label,
      selected_amount: amount + aicMembershipDepositAmount,
      payment_method: PaymentMethods.NETBANKING,
      deposit_code: appliedDepositCode || ''
    })
    await onDeposit(PaymentMethodModes.NETBANKING, async (clientAuthToken, orderId) => {
      Keyboard.dismiss()
      return await PaymentService.payWithNetBanking(orderId, clientAuthToken, bank.code)
    })
  }

  const renderItem = useCallback(
    ({ item }) => {
      const { name, transactionSuccessRate } = item
      const isBankDown = transactionSuccessRate === TransactionSuccessRate.DOWN ||
        paymentModesLowSuccessRate.includes(PaymentMethodSections.NETBANKING) ||
        paymentModesLowSuccessRate.includes(item.code)
      const isBankFluctuating = transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
      const isFluctuate = isBankFluctuating || (!disableDownMethods && isBankDown)
      const isDownMethodDisable = disableDownMethods && isBankDown

      const finalMessage = isDownMethodDisable
        ? `${name} is currently unavailable. Please choose another option to complete your payment.`
        : `${name} is currently experiencing low success rates. We recommend using an alternative method for a smoother experience.`

      return (
        <CustomTouchableOpacity
          style={[
            item.code === selectedBank?.code ? styles.BankNameContainerSelected : styles.BankNameContainer,
            isDownMethodDisable ? styles.disabledMethodStyle : {}
          ]}
          onPress={() => onNetBankingPress(item)}
          disabled={isDownMethodDisable}
        >
          <View style={styles.BankLabelContainer}>
            <CustomText style={styles.NameContainer}>{name}</CustomText>
            {item.code === selectedBank?.code ? <SVGS.CheckedIcon /> : null}
          </View>
          {(isBankDown || isFluctuate)
            ? (
              <View style={styles.NoteContainer}>
                <CustomText style={styles.Note}>{finalMessage}</CustomText>
              </View>
            )
            : null}
        </CustomTouchableOpacity>
      )
    },
    [isDark, selectedBank?.code]
  )

  const getItemLayout = useCallback(
    (data, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }),
    [ITEM_HEIGHT]
  )

  const onInfoIconPress = (): void => {
    Keyboard.dismiss()
    setShowDepositBreakupModal(true)
  }
  const onBreakupModalHide = (): void => {
    setShowDepositBreakupModal(false)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Select Bank'} />

      <ProcessingFeeStrip containerStyle={styles.StripContainer} onInfoIconPress={onInfoIconPress} cashMethod={PaymentMethodModes.NETBANKING}/>

      {depositInProcess && <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />}
      <View style={styles.SearchBoxContainer}>
        <View style={styles.SearchIcon}>
          <SVGS.Search />
        </View>
        <CustomTextInput
          value={store.PaymentStore.searchedBankText}
          style={styles.SearchInput}
          placeholder={'Search by Bank Name'}
          placeholderTextColor={colors.palette.grey70}
          onChangeText={store.PaymentStore.searchBank}
        />
      </View>
      <FlatList
        style={styles.ListStyle}
        data={filteredBankList}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
        ListHeaderComponent={
          <>
            <View style={styles.AllBankContainer}>
              <PayOption
                key={PaymentMethodSections.NETBANKING}
                title={'Popular Banks'}
                onMorePress={() => null}
                optionList={recommendedNetBankingList}
                onOptionPress={onNetBankingPress}
                type={PaymentMethodSections.NETBANKING}
                fluctuateOption={getFluctuateOptions(recommendedNetBankingList)}
                blockedOption={getBlockedOptions(recommendedNetBankingList)}
                showViewAll={false}
                selectedCashMethod={selectedBank}
                showProcessingFees={false}
              />
            </View>
            <CustomFastText style={styles.ListTitleStyle}>All Banks </CustomFastText>
          </>
        }
        ListFooterComponent={<View style={evaluateBottomSpace} />}
      />
      {
        gstApplicableOnDeposit
          ? <TotalAmountBottomSheetGst paymentMethod={PaymentMethodModes.NETBANKING} show={showDepositButton } onDepositPress={handleDeposit} setBottomSpace={setBottomSpace} onInfoIconPress={onInfoIconPress}/>
          : <TotalAmountBottomSheet paymentMethod={PaymentMethodModes.NETBANKING} show={showDepositButton } onDepositPress={handleDeposit} setBottomSpace={setBottomSpace} onInfoIconPress={onInfoIconPress}/>
      }
      <BreakupInfoModal isVisible={showDepositBreakupModal} onHide={onBreakupModalHide} />
    </View>
  )
})
