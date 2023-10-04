import React, { useCallback, useMemo, useState } from 'react'
import { FlatList, Keyboard, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTextInput, CustomTouchableOpacity, Icon, LoadProgress, ScreenHeader, ProcessingFeeStrip, TotalAmountBottomSheet, TotalAmountBottomSheetGst } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { PaymentService } from '@services'
import { BottomSpace, PaymentMethodModes, PaymentMethodSections, PaymentMethods, TransactionSuccessRate } from '@constants'

import { makeStyles } from './cashier-wallet-list.styles'
import { useDeposit } from '../cashier-add-cash-method/deposit-hook'

import Checked from './assets/checked.svg'
import { BreakupInfoModal } from '../cashier-add-cash-method/components'

const ITEM_HEIGHT = 56
interface CashierWalletsListProps {}

export const CashierWalletList: React.FunctionComponent<CashierWalletsListProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { amount, filteredWalletList, selectedPaymentMode, appliedDepositCode, gstApplicableOnDeposit } = store.PaymentStore
  const { paymentModesLowSuccessRate } = store.AppStaticConfigStore.cashierConfig
  const { depositInProcess, onDeposit } = useDeposit()

  const isPayU = selectedPaymentMode === 'payu_seamless'
  const [bottomSpace, setBottomSpace] = useState<BottomSpace>(BottomSpace.SheetClosed)
  const [showDepositBreakupModal, setShowDepositBreakupModal] = useState(false)
  const [selectedWallet, setSelectedWallet] = useState(null)
  const showDepositButton = !!(selectedWallet) && !showDepositBreakupModal

  const evaluateBottomSpace = useMemo (() => {
    switch (bottomSpace) {
      case BottomSpace.SheetClosed: return styles.BottomSpaceSheetClosed
      case BottomSpace.SheetOpenAllBreakupClosed: return gstApplicableOnDeposit ? styles.BottomSpaceSheetOpenAllBreakupClosedWithGst : styles.BottomSpaceSheetOpenAllBreakupClosed
      case BottomSpace.SheetOpenOnlyProcessingBreakupClosed: return gstApplicableOnDeposit ? styles.BottomSpaceSheetOpenOnlyProcessingBreakupClosedWithGst : styles.BottomSpaceSheetOpenOnlyProcessingBreakupClosed
      case BottomSpace.SheetAllOpen: return gstApplicableOnDeposit ? styles.BottomSpaceSheetAllOpenWithGst : styles.BottomSpaceSheetAllOpen
      default: return styles.BottomSpaceSheetAllOpen
    }
  }, [bottomSpace, gstApplicableOnDeposit])

  const handleDeposit = async () => {
    if (isPayU) store.PaymentStore.updateSelectedWallet(selectedWallet)
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.WALLET)
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore,
      {
        clicked_item_text: selectedWallet?.name || PaymentMethods.WALLET,
        selected_amount: amount,
        payment_method: PaymentMethods.WALLET,
        deposit_code: appliedDepositCode || ""
      }
    )
    await onDeposit(PaymentMethodModes.WALLET, async (clientAuthToken, orderId) => {
      Keyboard.dismiss()
      return await PaymentService.payWithWallet(orderId, clientAuthToken, selectedWallet.code)
    })
  }
  const onWalletPress = (wallet) => {
    setSelectedWallet((previousSelectedW) => (previousSelectedW && previousSelectedW?.code === wallet?.code ? null : wallet))
  }

  const renderItem = useCallback(({ item }) => {
    const { name, transactionSuccessRate } = item
    const isDown = (
      transactionSuccessRate === TransactionSuccessRate.DOWN ||
      paymentModesLowSuccessRate.includes(PaymentMethodSections.WALLET) ||
      paymentModesLowSuccessRate.includes(item.code)
    )

    return (
      <CustomTouchableOpacity style={item.code === selectedWallet?.code ? styles.WalletNameContainerSelected : styles.WalletNameContainer}
       onPress={() => onWalletPress(item)}>
        <View style={styles.BankLabelContainer}>
          <CustomText style={styles.NameContainer}>{name}</CustomText>
          {/* <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} /> */}
          {item.code === selectedWallet?.code ? <Checked /> : null}

        </View>
        {isDown ? (
          <View style={styles.NoteContainer}>
            <CustomText style={styles.NoteBold}>NOTE:</CustomText>
            <CustomText numberOfLines={2} style={styles.Note}>{`${name} is experiencing low success rate`}</CustomText>
          </View>
        ) : null}
      </CustomTouchableOpacity>
    )
  }, [isDark, selectedWallet])

  const onChangeText = (text) => {
    store.PaymentStore.searchWallet(text)
  }

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  const onInfoIconPress = () => {
    setShowDepositBreakupModal(true)
  }
  const onBreakupModalHide = () => {
    setShowDepositBreakupModal(false)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Wallets'} />
      {depositInProcess && (
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
      )}
      <ProcessingFeeStrip containerStyle={styles.StripContainer} onInfoIconPress={onInfoIconPress} cashMethod={PaymentMethodModes.WALLET}/>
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
        ListFooterComponent={<View style={evaluateBottomSpace} />}
      />
      {
          gstApplicableOnDeposit
            ? <TotalAmountBottomSheetGst paymentMethod={PaymentMethodModes.WALLET} show={showDepositButton } onDepositPress={handleDeposit} setBottomSpace={setBottomSpace} onInfoIconPress={onInfoIconPress}/>
            : <TotalAmountBottomSheet paymentMethod={PaymentMethodModes.WALLET} show={showDepositButton } onDepositPress={handleDeposit} setBottomSpace={setBottomSpace} onInfoIconPress={onInfoIconPress}/>
      }
      <BreakupInfoModal isVisible={showDepositBreakupModal} onHide={onBreakupModalHide} />
    </View>
  )
})
