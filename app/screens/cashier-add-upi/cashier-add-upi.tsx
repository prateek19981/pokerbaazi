import React, { useCallback, useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  CustomSafeAreaView,
  CustomText,
  CustomTouchableOpacity,
  LoadProgress,
  ScreenHeader,
} from '@components'
import { convertNumberToCommasKLC, Device, images, payOptionImageName, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { Juspay } from '@services'

import { makeStyles } from '../cashier-add-card/cashier-add-card.styles'
import { PaymentMethods } from '@constants'
import { useTheme } from '@theme'

export interface AddUpiProps {
  route?: any
}

const ScreenId = 'Cashier.AddUpi'

export const CashierAddUpi: React.FunctionComponent<AddUpiProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const juspay = Juspay.getInstance()

  const [depositInProcess, setDepositProcessStatus] = useState(false)

  const { amount, depositCash, availableApps, updateSelectedPaymentMethod, selectedPaymentMode, appliedDepositCode } = rootStore.PaymentStore

  const isJuspay = selectedPaymentMode === 'juspay'

  const onDeposit = async (cb: (clientAuthToken, orderId) => any) => {
    Keyboard.dismiss()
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

  const onAvailableAppUpiPress = async (app) => {
    updateSelectedPaymentMethod('upi')
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, rootStore.AuthStore,
      {
        clicked_item_text: 'PROCEED',
        selected_amount: amount,
        payment_method: PaymentMethods.UPI,
        deposit_code: appliedDepositCode || ""
      }
    )
    await onDeposit(async (clientAuthToken, orderId) => {
      return await juspay.upiIntent(orderId, clientAuthToken, app.packageName)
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
  }, [])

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
