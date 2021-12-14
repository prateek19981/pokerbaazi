import React, { useState } from 'react'
import { Keyboard, Text, TouchableOpacity, View } from 'react-native'

import { PaymentMethodItemProps } from './payment-method-item.props'
import { styles } from './payment-method-item.styles'
import { useStores } from '@models'
import { Device, images } from '@utils'
import { AddedCardList, AddNewButton, PayOption } from '../../../../screens/cashier-add-cash-method/compoennts'
import { DialogStatus, PaymentMethods, PaymentModes } from '@constants'
import { Juspay } from '@services'
import { CustomImage } from '@components'
import PaymentMethodArrow from '../../assets/payment_method.svg'

const ScreenId = 'PaymentMethodTutorial'

export const PaymentMethodItem: React.FunctionComponent<PaymentMethodItemProps> = (props) => {
  const { appNavRef } = props

  const store = useStores()
  const juspay = Juspay.getInstance()

  const [isLoading, setLoader] = useState(false)
  const [isJupayIntiateFailed, setJupayIntiateFailedStatus] = useState(false)
  const [depositInProcess, setDepositProcessStatus] = useState(false)

  const {
    amount,
    depositCash,
    paymentMethods,
    getPaymentStoreData,
    updateSelectedPaymentMethod,
    paymentUrl,
    paymentParameters,
    clearPaymentState,
    selectedPaymentMode,
    updateAppliedDepositCode,
    juspayCustomerId,
    availableApps,
    updateAvailableApps,
    updateTransactionId,
    updateSelectedNetBankingOption,
    updateSelectedWallet,
    deleteCard,
  } = store.PaymentStore

  const { setShowTutorial, setScreenTutorialDone, setCurrentScreen } = store.AuthStore

  const { cardStore, netBankingStore, walletStore } = paymentMethods
  const isPayU = selectedPaymentMode === PaymentModes.PAYU
  const isJsupayMode = selectedPaymentMode === PaymentModes.JUSPAY
  const paytmWallet = ((walletStore.walletsList || []).filter(({ name }) => (name || '').toLowerCase().includes('paytm')) || [])[0]
  const isPaytmAppExist = ((availableApps || []).filter(({ appName }) => (appName || '').toLowerCase().includes('paytm')) || [])[0]

  const onDeposit = async (cb: (clientAuthToken, orderId) => void) => {
    Keyboard.dismiss()
    setDepositProcessStatus(true)
    const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = await depositCash(ScreenId)
    if (clientTokenExpiry > +new Date() && orderId && isJsupayMode) {
      cb && await cb(clientAuthToken, orderId)
    }
    setDepositProcessStatus(false)
  }

  const onPaytmAllInOne = async () => {
    await onDeposit(async (clientAuthToken, orderId) => {
      const { status } = await juspay.isAppReady()
      if (status) {
        await juspay.paytmAllInOne(orderId, clientAuthToken, true)
      } else {
        return await juspay.wallet(orderId, clientAuthToken, paytmWallet?.code)
      }
      return true
    })
  }

  const recommendedSection = () => {
    return (
      <>
        <Text style={styles.SectionTitleText}>RECOMMENDED</Text>
        <View style={styles.RecommendedContainer}>
          <View style={styles.MoreOptionWrapper}>
            <View style={styles.RecommendedImageContainer}>
              <CustomImage source={images['image_paytm']} style={styles.PaytmLogo} />
            </View>
            <TouchableOpacity style={styles.QuickPayButton} onPress={onPaytmAllInOne}>
              <Text style={styles.QuickPayButtonText}>Pay</Text>
            </TouchableOpacity>
          </View>
        </View>
      </>
    )
  }
  const onSavedCardPay = async (card) => {
    updateSelectedPaymentMethod(PaymentMethods.CARD)
    await onDeposit(async (clientAuthToken, orderId) => {
      return await juspay.savedCard(orderId, clientAuthToken, card.cvv, card.paymentOptionId, card.cardNo)
    })
  }

  const onDeleteCard = (card) => {
    const { paymentOptionId } = card

    store.ToasterStore.showDialog({
      id: ScreenId,
      status: DialogStatus.REQUESTED,
      header: 'accountApi.removeCardHeader',
      message: 'accountApi.removeCardMessage',
      note: null,
      buttons: [
        {
          actionText: 'NO',
          action: () => {},
          style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
        },
        {
          actionText: 'YES',
          action: async () => {
            setDepositProcessStatus(true)
            const deleted = await deleteCard(ScreenId, paymentOptionId)
            if (deleted) {
              await getPaymentStoreData(ScreenId)
            }
            setDepositProcessStatus(false)
          },
        },
      ],
    })

    // await deleteCard()
  }
  const cardPaymentMethod = (title = '') => {
    return (
      <>
        <Text style={styles.SectionTitleText}>{title}</Text>
        <View style={styles.SaveCardSectionContainer}>
          <AddedCardList
            onPayPress={onSavedCardPay}
            cards={cardStore.cardList}
            onDeleteCard={onDeleteCard}
          />
          <AddNewButton
            onPress={() => {
              setScreenTutorialDone("Payment")
              setShowTutorial(false)
              appNavRef.current.navigate('CashierAddCard')
            }}
            title={isPayU ? 'PAY VIA CARD' : 'ADD NEW CARD'}
            subTitle={isPayU ? 'Pay via credit / debit card' : 'Save and pay via cards'}
            iconList={[
              { name: 'image_visa', height: 12, width: 37 },
              { name: 'image_master', height: 18, width: 30 },
              { name: 'image_amax', height: 24, width: 24 },
            ]}
          />
        </View>
      </>
    )
  }
  const onAvailableAppUpiPress = async (app) => {
    updateSelectedPaymentMethod(PaymentMethods.UPI)
    await onDeposit(async (clientAuthToken, orderId) => {
      return juspay.upiIntent(orderId, clientAuthToken, app.packageName)
    })
  }

  return (
    <TouchableOpacity style={{ height: '100%', paddingTop: 35 }} onPress={
      () => {
        setShowTutorial(false)
        setScreenTutorialDone('Payment')
      }
    }>
      <View style={styles.TopArrowView}>
        <View style={styles.TopArrowTextView}>
          <Text style={styles.ArrowText}>Choose a payment method, {'\n'} tap ‘Pay’</Text>
        </View>
        <View style={styles.ArrowView}>
          <PaymentMethodArrow />
        </View>

      </View>
      {Device.isAndroid && (isPaytmAppExist || paytmWallet) && (recommendedSection())}
      {cardStore.cardList && cardStore.cardList.length > 0 && cardPaymentMethod('VIEW SAVED CREDIT / DEBIT CARDS')}
      {availableApps && availableApps.length > 0 ? (
        <PayOption
          onMorePress={() => {
            setScreenTutorialDone("Payment")
            setShowTutorial(false)
            appNavRef.current.navigate('CashierAddUpi')
          }}
          optionList={availableApps && (availableApps.map((app) => ({ ...app, name: app.appName }))).slice(0, 4)}
          onOptionPress={onAvailableAppUpiPress}
          blockedOption={['X', 'Y', 'Z']}
        />
      ) : (
        <AddNewButton
          onPress={() => {
            setScreenTutorialDone("Payment")
            setShowTutorial(false)
            appNavRef.current.navigate('CashierAddUpi')
          }}
          title={isPayU ? 'PAY VIA UPI' : 'ADD A NEW UPI'}
          subTitle={'You need to have a registered UPI ID'}
          iconList={[
            { name: 'image_gpay', height: 12, width: 31 },
            { name: 'image_upi', height: 9, width: 32 },
            { name: 'image_phonepe', height: 10, width: 31 },
          ]}
        />
      )}
    </TouchableOpacity>
  )
}
