import React, { useCallback } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  CustomSafeAreaView,
  CustomText,
  CustomTouchableOpacity,
  LoadProgress,
  ScreenHeader,
} from '@components'
import { convertNumberToCommasKLC, Device, images, payOptionImageName, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { PaymentService } from '@services'

import { makeStyles } from '../cashier-add-card/cashier-add-card.styles'
import { PaymentMethods } from '@constants'
import { useTheme } from '@theme'
import { useDeposit } from '../cashier-add-cash-method/deposit-hook'

export interface AddUpiProps {
  route?: any
}

export const CashierAddUpi: React.FunctionComponent<AddUpiProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const { depositInProcess, onDeposit } = useDeposit()
  const { amount, availableApps, updateSelectedPaymentMethod, appliedDepositCode } = rootStore.PaymentStore

  const onAvailableAppUpiPress = async (app) => {
    updateSelectedPaymentMethod('upi')
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, rootStore.AuthStore,
      {
        clicked_item_text: app?.name || PaymentMethods.UPI,
        selected_amount: amount,
        payment_method: PaymentMethods.UPI,
        deposit_code: appliedDepositCode || ""
      }
    )
    await onDeposit(async (clientAuthToken, orderId) => {
      return await PaymentService.payWithUpiIntent(orderId, clientAuthToken, app.packageName)
    })
  }

  const renderUpiApps = useCallback((item) => {
    const { appName } = item
    const imgName = payOptionImageName(appName)
    return (
      <View key={appName} style={styles.RecommendedContainer}>
        <View style={styles.MoreOptionWrapper}>
          <View style={styles.RecommendedImageContainer}>
            <View style={styles.PaytmLogoContainer}>
              <CustomImage source={images[imgName]} style={styles.PaytmLogo}/>
            </View>
            <CustomText style={styles.UpiAppName}>{appName}</CustomText>
          </View>
          <CustomTouchableOpacity style={styles.QuickPayButton} onPress={() => onAvailableAppUpiPress(item)}>
            <CustomText style={styles.QuickPayButtonText}>Pay</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
    )
  }, [isDark])

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Add UPI'} />
      {depositInProcess && (
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
      )}
      <View style={styles.AddAmountContainer}>
        <CustomText style={styles.AddAmountText}>Amount to be added</CustomText>
        <CustomText style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, true)}</CustomText>
      </View>
      <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
        <View style={styles.UpiList}>
          {availableApps && availableApps.map((item) => {
            return renderUpiApps(item)
          })}
        </View>
      </ScrollView>
    </CustomSafeAreaView>
  )
})
