import React, { useCallback, useMemo, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  CustomSafeAreaView,
  CustomText,
  CustomTouchableOpacity,
  LoadProgress,
  ScreenHeader,
  ProcessingFeeStrip,
  TotalAmountBottomSheet,
  TotalAmountBottomSheetGst
} from '@components'
import { Device, payOptionImageNameUpiList, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { PaymentService } from '@services'

import { makeStyles } from '../cashier-add-upi/cashier-add-upi.styles'
import { BottomSpace, PaymentMethodModes, PaymentMethods, PaymentMethodSections } from '@constants'
import { useTheme } from '@theme'
import { SVGS, getImage } from '@assets'
import { BreakupInfoModal } from '../cashier-add-cash-method/components'
import { useDeposit } from '../cashier-add-cash-method/deposit-hook'

export interface AddUpiProps {
  route?: any
}

export const CashierAddUpi: React.FunctionComponent<AddUpiProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { depositInProcess, onDeposit } = useDeposit()
  const { amount, upiList, appliedDepositCode, gstApplicableOnDeposit, aicMembershipDepositAmount } = store.PaymentStore
  const [bottomSpace, setBottomSpace] = useState<BottomSpace>(BottomSpace.SheetClosed)
  const [showDepositBreakupModal, setShowDepositBreakupModal] = useState(false)
  const { paymentModesLowSuccessRate, disableDownMethods } = store.AppStaticConfigStore.cashierConfig

  const [selectedUpi, setSelectedUpi] = useState(null)
  const showDepositButton = !!selectedUpi && !showDepositBreakupModal

  const evaluateBottomSpace = useMemo(() => {
    switch (bottomSpace) {
      case BottomSpace.SheetClosed:
        return styles.BottomSpaceSheetClosed
      case BottomSpace.SheetOpenAllBreakupClosed:
        return gstApplicableOnDeposit ? styles.BottomSpaceSheetOpenAllBreakupClosedWithGst : styles.BottomSpaceSheetOpenAllBreakupClosed
      case BottomSpace.SheetOpenOnlyProcessingBreakupClosed:
        return gstApplicableOnDeposit
          ? styles.BottomSpaceSheetOpenOnlyProcessingBreakupClosedWithGst
          : styles.BottomSpaceSheetOpenOnlyProcessingBreakupClosed
      case BottomSpace.SheetAllOpen:
        return gstApplicableOnDeposit ? styles.BottomSpaceSheetAllOpenWithGst : styles.BottomSpaceSheetAllOpen
      default:
        return styles.BottomSpaceSheetAllOpen
    }
  }, [bottomSpace, gstApplicableOnDeposit])

  const onAvailableAppUpiPress = (upiApp) => {
    setSelectedUpi((previousSelectedUpi) => (previousSelectedUpi && previousSelectedUpi?.code === upiApp?.code ? null : upiApp))
  }

  const handleDeposit = async () => {
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.UPI)
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: selectedUpi?.name || PaymentMethods.UPI,
      selected_amount: amount + aicMembershipDepositAmount,
      payment_method: PaymentMethods.UPI,
      deposit_code: appliedDepositCode || ''
    })
    await onDeposit(PaymentMethodModes.UPI, async (clientAuthToken, orderId) => await PaymentService.payWithUpiIntent(orderId, clientAuthToken, selectedUpi))
  }

  const renderUpiApps = useCallback(
    (item) => {
      const { appName, name } = item
      const isUpiDown = paymentModesLowSuccessRate.includes(PaymentMethodSections.UPI) ||
        paymentModesLowSuccessRate.includes(item.code)

      const isDownMethodDisable = disableDownMethods && isUpiDown

      const finalMessage = isDownMethodDisable
        ? `${name} is currently unavailable. Please choose another option to complete your payment.`
        : `${name} is currently experiencing low success rates. We recommend using an alternative method for a smoother experience.`

      const imgName = payOptionImageNameUpiList(appName)
      return (
        <CustomTouchableOpacity
          disabled={isDownMethodDisable}
          key={appName}
          style={[
            item.code === selectedUpi?.code ? styles.UpiNameContainerSelected : styles.UpiNameContainer,
            isDownMethodDisable ? styles.disabledMethodStyle : {}
          ]}
          onPress={() => onAvailableAppUpiPress(item)}
        >
          <View style={styles.MoreOptionWrapper}>
            <View style={styles.RecommendedImageContainer}>
              <View style={styles.PaytmLogoContainer}>
                <CustomImage source={getImage(imgName)} style={styles.PaytmLogo} />
              </View>
              <CustomText style={styles.UpiAppName}>{appName}</CustomText>
              <View style={styles.FlexGap} />
              {item.code === selectedUpi?.code ? <SVGS.CheckedIcon /> : null}
            </View>
          </View>
          {isUpiDown
            ? (
              <View style={styles.NoteContainer}>
                <CustomText numberOfLines={2} style={styles.Note}>
                  {finalMessage}
                </CustomText>
              </View>
            )
            : null}
        </CustomTouchableOpacity>
      )
    },
    [isDark, selectedUpi]
  )

  const onInfoIconPress = () => {
    setShowDepositBreakupModal(true)
  }
  const onBreakupModalHide = () => {
    setShowDepositBreakupModal(false)
  }
  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Add UPI'} />
      {depositInProcess && <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />}
      <ProcessingFeeStrip containerStyle={styles.StripContainer} onInfoIconPress={onInfoIconPress} cashMethod={PaymentMethodModes.UPI} />
      <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
        <View style={styles.UpiList}>{upiList?.map(renderUpiApps)}</View>
        <View style={evaluateBottomSpace} />
      </ScrollView>
      {gstApplicableOnDeposit
        ? (
          <TotalAmountBottomSheetGst
            paymentMethod={PaymentMethodModes.UPI}
            show={showDepositButton}
            onDepositPress={handleDeposit}
            setBottomSpace={setBottomSpace}
            onInfoIconPress={onInfoIconPress}
          />
        )
        : (
          <TotalAmountBottomSheet
            paymentMethod={PaymentMethodModes.UPI}
            show={showDepositButton}
            onDepositPress={handleDeposit}
            setBottomSpace={setBottomSpace}
            onInfoIconPress={onInfoIconPress}
          />
        )}
      <BreakupInfoModal isVisible={showDepositBreakupModal} onHide={onBreakupModalHide} />
    </CustomSafeAreaView>
  )
})
