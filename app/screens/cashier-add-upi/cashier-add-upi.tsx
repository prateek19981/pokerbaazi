import React, { useCallback, useState } from 'react'
import { Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomImage, CustomSafeAreaView, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { useStores } from '@models'
import { Juspay } from '@services'

import { payLogoImageName } from '../cashier-add-cash-method/constants'
import { styles } from '../cashier-add-card/cashier-add-card.styles'

export interface AddUpiProps {
  route?: any
}

const ScreenId = 'Cashier.AddUpi'

export const CashierAddUpi: React.FunctionComponent<AddUpiProps> = observer(() => {
  const rootStore = useStores()
  const juspay = Juspay.getInstance()

  const [vpa, setVpa] = useState('')
  const [errorMsgForVPA, setErrorMsgForVPA] = useState('')
  const [depositInProcess, setDepositProcessStatus] = useState(false)

  const { amount, depositCash, availableApps, updateSelectedPaymentMethod, selectedPaymentMode, addNewUpi } = rootStore.PaymentStore

  const isJuspay = selectedPaymentMode === 'juspay'

  const onDeposit = async (cb: (clientAuthToken, orderId) => any) => {
    Keyboard.dismiss()
    setDepositProcessStatus(true)
    const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = await depositCash(ScreenId)
    if (clientTokenExpiry > +new Date() && orderId && cb && isJuspay) {
      await cb(clientAuthToken, orderId)
    }
    setDepositProcessStatus(false)
  }

  const onAvailableAppUpiPress = async (app) => {
    updateSelectedPaymentMethod('upi')
    await onDeposit(async (clientAuthToken, orderId) => {
      return await juspay.upiIntent(orderId, clientAuthToken, app.packageName)
    })
  }

  const onSubmit = async () => {
    Keyboard.dismiss()
    if (/^[\w.-]+@[\w.-]+$/.test(vpa)) {
      addNewUpi(vpa)
      updateSelectedPaymentMethod('upi')
      await onDeposit(async (clientAuthToken, orderId) => {
        return await juspay.upiCollect(orderId, clientAuthToken, vpa)
      })
    } else {
      setErrorMsgForVPA('Invalid UPI ID!')
    }
  }

  const handleUpiTextChange = (text) => {
    errorMsgForVPA && setErrorMsgForVPA('')
    setVpa(text)
  }

  const renderUpiApps = useCallback((item) => {
    const { appName } = item
    const imgName = payLogoImageName(appName)
    return (
      <View key={appName} style={styles.RecommendedContainer}>
        <View style={styles.MoreOptionWrapper}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: '2%' }}>
            <CustomImage source={images[imgName]} style={styles.PaytmLogo}/>
            <Text style={styles.UpiAppName}>{appName}</Text>
          </View>
          <TouchableOpacity style={styles.QuickPayButton} onPress={() => onAvailableAppUpiPress(item)}>
            <Text style={styles.QuickPayButtonText}>Pay</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }, [])

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Add UPI'} />
      {depositInProcess && (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
      )}
      <View style={styles.AddAmountContainer}>
        <Text style={styles.AddAmountText}>Amount to be added</Text>
        <Text style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, true)}</Text>
      </View>
      <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
        <CardView style={styles.Form}>
          <BetterInput
            placeholder={'Enter UPI ID'}
            keyboardType={'email-address'}
            returnKeyType={'done'}
            descriptiveText=""
            isError={errorMsgForVPA}
            errorText={errorMsgForVPA}
            value={vpa}
            autoFocus={true}
            onChangeText={handleUpiTextChange}
          />
          <TouchableOpacity style={styles.Button} onPress={onSubmit}>
            <Text style={styles.ButtonText}>PROCEED</Text>
          </TouchableOpacity>
        </CardView>
        <View style={styles.UpiList}>
          {availableApps && availableApps.map((item) => {
            return renderUpiApps(item)
          })}
        </View>
      </ScrollView>
    </CustomSafeAreaView>
  )
})
