import React, { useEffect } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/native'

import { LoadProgress, LottieView, ScreenHeader, CardView, CustomImage, CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomEventFB, ScrollView } from '@utils'
import { useStores } from '@models'
import { config } from '@config'

import paymentFailed from './assets/payment-failed.json'
import paymentSuccess from './assets/payment-success.json'
import paymentPending from './assets/payment-pending.json'
import PaymentReceipt from './assets/payment-transfer-failed.svg'

import { makeStyles } from './cashier-payment-status.styles'
import { translate } from '@translate'
import { DIALOG_STATE, SnackbarStatus } from '@constants'
import { useTheme } from '@theme'
import { BrowserView } from '../browser-view'
import { Device } from '@baazi-games/rn-utils-device'
import { Ticket } from './components/ticket'

const screenId = 'Cashier.PaymentStatus'

enum PAYMENT_STATUS {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed'
}

const paymentMethods = {
  card: 'Card',
  upi: 'UPI',
  netbanking: 'Net Banking',
  wallet: 'Wallet'
}

const getLottieSource = (status) => {
  switch (status) {
    case PAYMENT_STATUS.SUCCESS: return paymentSuccess
    case PAYMENT_STATUS.FAILED: return paymentFailed
    default: return paymentPending
  }
}

export const CashierPaymentStatus = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const {
    amount,
    fetchPaymentStatus,
    isGettingPaymentStatus,
    paymentStatusInfo,
    preFetchPaymentStatus,
    paymentParameters,
    lastTransaction,
    updateAppliedDepositCode
  } = store.PaymentStore

  const { selectedPaymentMethod, appliedDepositCode, minDepositForAppliedCode } = lastTransaction || {}
  const { depositCode, totalAmount, depositCodeDesc, rcb, fppBonus, tickets, bonusStatus, releaseDocument, aadharDigilockerUrl, releaseMessage, digiLockerUrlError } = paymentStatusInfo
  const paymentStatus = paymentStatusInfo.paymentStatus.toLowerCase()
  const lottieSource = getLottieSource(paymentStatus)
  const totalTickets = tickets.length || 0
  const isFtd = (bonusStatus || '').toLowerCase() === 'pending'
  const ftdDocType = (releaseDocument || 'KYC').toUpperCase()

  console.log("paymentStatusInfo", paymentStatusInfo)

  const onTryAgainPress = () => {
    updateAppliedDepositCode(appliedDepositCode, minDepositForAppliedCode)
    navigation.navigate('CashierAddCash')
  }

  const onCashierPress = () => {
    navigation.navigate('Cashier')
  }

  const onVerifyDocPress = () => {
    if (digiLockerUrlError) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.digiLockerUrlError' })
    } else if (releaseMessage) {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.REQUESTED,
        header: translate('accountApi.ftdHeader'),
        message: releaseMessage,
        note: null,
        buttons: [],
      }, { translate: false })
    } else {
      navigation.navigate('DrawerKycWrapper', { releaseDocument, aadharDigilockerUrl })
    }
  }

  const goToFaq = () => {
    const queryString = store.UserStore.getProfileQueryString()
    navigation.navigate('BrowserView', { uri: `${config.FAQ}?${queryString}`, title: 'FAQs', showHeader: false })
  }

  const goToSupport = () => {
    const queryString = store.UserStore.getProfileQueryString()
    navigation.navigate('BrowserView', {
      uri: `${config.CHAT_WITH_US}?${queryString}`,
      title: 'Helpdesk',
      showHeader: false,
    })
  }

  useEffect(() => {
    preFetchPaymentStatus()
    fetchPaymentStatus(screenId)
  }, [])

  useEffect(() => {
    if (paymentStatus === PAYMENT_STATUS.SUCCESS) {
      trackCustomEventFB(TRACK_EVENTS.ADD_CASH_SUCCESS, store.AuthStore)
      if (fppBonus) {
        navigation.dispatch(StackActions.popToTop())
        navigation.navigate('FTDBonusDetails')
      }
    } else if (paymentStatus === PAYMENT_STATUS.PENDING) {
      trackCustomEventFB(TRACK_EVENTS.ADD_CASH_PENDING, store.AuthStore)
    } else if (paymentStatus === PAYMENT_STATUS.FAILED) {
      trackCustomEventFB(TRACK_EVENTS.ADD_CASH_FAILED, store.AuthStore)
    }
  }, [fppBonus])

  const isRcbExist = !!(rcb + '').trim()
  return (
    <View style={styles.FullFlex}>
      <ScreenHeader title={paymentStatus ? `Payment  ${paymentStatus}` : 'Updating status'} leftComponent={<View />} />
      {(isGettingPaymentStatus || fppBonus) ? (
        <LoadProgress visible={true} />
      ) : (
        <View style={styles.FullFlex}>
          {paymentStatus === PAYMENT_STATUS.SUCCESS ? (
            <View style={styles.CenterFlex}>
              <View style={styles.PixelEventContainer}>
                {
                  Device.isProd ? (
                    <BrowserView route={{
                      params: {
                        uri: config.DEPOSIT_SUCCESS_EVENT_URL.replace('__DEPOSIT_AMOUNT__', totalAmount).replace('__TRANSACTION_ID__', paymentParameters.txnid),
                        showHeader: false,
                        shouldStartLoad: false
                      },
                    }} />
                  ) : null
                }
              </View>
              <LottieView style={styles.LottieView} source={lottieSource} loop={true} autoPlay={true} />
            </View>
          ) : (
            <View style={styles.Container}>
              <CardView style={styles.RefernceCard}>
                <PaymentReceipt />
                <Text style={styles.IdText}>{`Reference ID - ${paymentParameters.txnid}`}</Text>
                {![PAYMENT_STATUS.SUCCESS, PAYMENT_STATUS.FAILED].includes(paymentStatus) && (
                  <Text style={styles.PendingText}>It might take 2-3 hours for the payment to be processed.</Text>
                )}
              </CardView>
              <CardView style={styles.PaymentInfoContainer}>
                {[
                  { title: 'Net Amount', value: `₹${convertNumberToCommasKLC(amount, false, true)}` },
                  { title: 'Deposit Method', value: paymentMethods[selectedPaymentMethod] },
                ].map((item, index) => {
                  return (
                    <View key={`info-${index}`} style={[styles.InfoWrapper, index !== 0 && styles.Border]}>
                      <Text style={styles.Title}>{item.title}</Text>
                      <Text style={styles.Value}>{item.value}</Text>
                    </View>
                  )
                })}
              </CardView>
            </View>
          )}
          <View style={styles.OfferContainer}>
          {paymentStatus === PAYMENT_STATUS.SUCCESS && !!depositCode && (
            <ScrollView style={styles.ScrollView}>
            <View style={styles.SuccessInfoContainer}>
              <Text style={styles.OfferText}>{`Offer Code: ${depositCode}`}</Text>
              {totalTickets > 0 && (
                <View>
                  <Text style={styles.TicketDesc}>
                    {totalTickets > 1
                      ? 'Your tickets have been applied and you have been automatically registered for tournaments'
                      : 'Your ticket has been applied and you have been automatically registered for tournament'}
                  </Text>
                  {tickets.map((ticket) => {
                    return <Ticket key={ticket.name} name={ticket.name} time={ticket.startDate} />
                  })}
                </View>
              )}
              {isRcbExist && (
                <View style={styles.DataFieldWrapper}>
                  <Text style={styles.BonusText}>+{Math.round((rcb / (totalAmount - rcb)) * 100)}% Bonus</Text>
                  <Text style={styles.AmountText}>₹ {Math.round(rcb)}</Text>
                </View>
              )}
              {isRcbExist && <Text style={styles.BonusDefineText}>This amount will be credited as Bonus</Text>}
              {isRcbExist && (
                <View style={styles.DataFieldWrapper}>
                  <Text style={styles.TotalText}>Total amount with Bonus</Text>
                  <Text style={styles.AmountText}>₹ {totalAmount}</Text>
                </View>
              )}
            </View>
            </ScrollView>
          )}
          {isFtd && isRcbExist ? (
            <View>
              <View style={styles.FtdImageContainer}>
                <CustomImage source={images['image_bonus_kyc']} style={styles.FtdImage} />
                <View style={styles.FdtTextContainer}>
                  <Text style={styles.VerifyPanTitleText}>
                    {translate('bonusModal.verifyPanTitle').replace('__DOC__', ftdDocType)}
                    <View style={styles.CashIconContainer}>
                      <CustomImage source={images['image_bonus_cash']} style={styles.CashIcon} />
                    </View>
                    {translate('bonusModal.bonus').replace('__BONUS__', rcb)}
                  </Text>
                  <Text style={styles.VerifyPanDescText}>
                    <Text style={[styles.VerifyPanDescText, styles.BoldText]}>
                      {translate('bonusModal.cashBonus').replace('__BONUS__', rcb)}
                    </Text>
                    {translate('bonusModal.willBeCredited').replace('__DOC__', ftdDocType)}
                  </Text>
                </View>
              </View>
              <View style={styles.DisclaimerContainer}>
                <View style={styles.NoteContainer}>
                  <Text style={styles.NoteBold}>{translate('bonusModal.note')}:</Text>
                  <Text numberOfLines={1} style={styles.Note}>
                    {translate('bonusModal.disclaimer')}
                  </Text>
                </View>
              </View>
              <View style={styles.FtdButtonContainer}>
                <CustomTouchableOpacity onPress={onCashierPress} style={styles.FtdCashierButton}>
                  <Text style={styles.FtdCashierButtonText}>CASHIER</Text>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity onPress={onVerifyDocPress} style={styles.FtdPanButton}>
                  <Text style={styles.FtdPanButtonText}>{`VERIFY ${ftdDocType} TO CLAIM`}</Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.ButtonWrapper}>
              {paymentStatus === PAYMENT_STATUS.SUCCESS ? (
                <CustomTouchableOpacity onPress={onCashierPress} style={styles.LobbyButton}>
                  <Text style={styles.LobbyButtonText}>CASHIER</Text>
                </CustomTouchableOpacity>
              ) : (
                <>
                  <CustomTouchableOpacity
                    onPress={paymentStatus === PAYMENT_STATUS.FAILED ? onTryAgainPress : goToSupport}
                    style={styles.StartPlayingButton}
                  >
                    <Text style={styles.StartPlayingText}>
                      {paymentStatus === PAYMENT_STATUS.FAILED ? 'TRY AGAIN' : 'Chat with us'}
                    </Text>
                  </CustomTouchableOpacity>
                  <View style={styles.InnerContainer}>
                    <CustomTouchableOpacity onPress={goToFaq} style={styles.FaqButton}>
                      <Text style={styles.LobbyButtonText}>View FAQs</Text>
                    </CustomTouchableOpacity>
                    <CustomTouchableOpacity
                      onPress={paymentStatus === PAYMENT_STATUS.FAILED ? goToSupport : onCashierPress}
                      style={styles.PaymentStatusButton}
                    >
                      <Text style={styles.LobbyButtonText}>
                        {paymentStatus === PAYMENT_STATUS.FAILED ? 'Chat with us' : 'Cashier'}
                      </Text>
                    </CustomTouchableOpacity>
                  </View>
                </>
              )}
            </View>
          )}
        </View>
      </View>
      )}
    </View>
  )
})
