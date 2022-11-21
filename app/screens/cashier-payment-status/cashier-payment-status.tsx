import React, { useEffect } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/native'

import { LoadProgress, CustomLottieView, ScreenHeader, CardView, CustomImage, CustomTouchableOpacity, CustomText } from '@components'
import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomEventFB, ScrollView, Device, trackEventFirebasePurchase } from '@utils'
import { useStores } from '@models'
import { config } from '@config'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { DIALOG_STATE, SnackbarStatus } from '@constants'

import paymentFailed from './assets/payment-failed.json'
import paymentSuccess from './assets/payment-success.json'
import paymentPending from './assets/payment-pending.json'
import PaymentReceipt from './assets/payment-transfer-failed.svg'

import { BrowserView } from '../browser-view'
import { Ticket } from './components/ticket'

import { makeStyles } from './cashier-payment-status.styles'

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
  const { amount, isGettingPaymentStatus, paymentStatusInfo, paymentParameters, lastTransaction } = store.PaymentStore

  const { selectedPaymentMethod, appliedDepositCode, minDepositForAppliedCode } = lastTransaction || {}
  const { depositCode, totalAmount, rcb, fppBonus, tickets, bonusStatus, releaseDocument, aadharDigilockerUrl, releaseMessage, digiLockerUrlError } = paymentStatusInfo
  const paymentStatus = paymentStatusInfo.paymentStatus.toLowerCase()
  const lottieSource = getLottieSource(paymentStatus)
  const totalTickets = tickets.length || 0
  const isFtd = (bonusStatus || '').toLowerCase() === 'pending'
  const ftdDocType = (releaseDocument || 'KYC').toUpperCase()

  const onTryAgainPress = () => {
    store.PaymentStore.updateAppliedDepositCode(appliedDepositCode, minDepositForAppliedCode)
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
    store.PaymentStore.getPaymentStatus()
  }, [])

  useEffect(() => {
    if (lastTransaction?.paymentStatus) {
      if (paymentStatus === PAYMENT_STATUS.SUCCESS) {
        trackEventFirebasePurchase(store.AuthStore, lastTransaction.txnid, amount, lastTransaction.appliedDepositCode)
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
    }
  }, [lastTransaction])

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
              <CustomLottieView style={styles.CustomLottieView} source={lottieSource} loop={true} autoPlay={true} />
            </View>
          ) : (
            <View style={styles.Container}>
              <CardView style={styles.ReferenceCard}>
                <PaymentReceipt />
                <CustomText style={styles.IdText}>{`Reference ID - ${paymentParameters.txnid}`}</CustomText>
                {![PAYMENT_STATUS.SUCCESS, PAYMENT_STATUS.FAILED].includes(paymentStatus) && (
                  <CustomText style={styles.PendingText}>It might take 2-3 hours for the payment to be processed.</CustomText>
                )}
              </CardView>
              <CardView style={styles.PaymentInfoContainer}>
                {[
                  { title: 'Net Amount', value: `₹${convertNumberToCommasKLC(amount, false, true)}` },
                  { title: 'Deposit Method', value: paymentMethods[selectedPaymentMethod] },
                ].map((item, index) => {
                  return (
                    <View key={`info-${index}`} style={[styles.InfoWrapper, index !== 0 && styles.Border]}>
                      <CustomText style={styles.Title}>{item.title}</CustomText>
                      <CustomText style={styles.Value}>{item.value}</CustomText>
                    </View>
                  )
                })}
              </CardView>
            </View>
          )}
          {paymentStatus === PAYMENT_STATUS.SUCCESS && !!depositCode && (
          <View style={styles.OfferContainer}>
            <ScrollView style={styles.ScrollView}>
            <View style={styles.SuccessInfoContainer}>
              <CustomText style={styles.OfferText}>{`Offer Code: ${depositCode}`}</CustomText>
              {totalTickets > 0 && (
                <View>
                  <CustomText style={styles.TicketDesc}>
                    {totalTickets > 1
                      ? 'Your tickets have been applied and you have been automatically registered for tournaments'
                      : 'Your ticket has been applied and you have been automatically registered for tournament'}
                  </CustomText>
                  {tickets.map((ticket) => {
                    return <Ticket key={ticket.name} serverUrl={ticket.serverUrl} serverId={ticket.serverId} tourneyId={ticket.tourneyId} name={ticket.name} time={ticket.startDate} />
                  })}
                </View>
              )}
              {isRcbExist && (
                <View style={styles.DataFieldWrapper}>
                  <CustomText style={styles.BonusText}>+{Math.round((rcb / (totalAmount - rcb)) * 100)}% Bonus</CustomText>
                  <CustomText style={styles.AmountText}>₹ {Math.round(rcb)}</CustomText>
                </View>
              )}
              {isRcbExist && <CustomText style={styles.BonusDefineText}>This amount will be credited as Bonus</CustomText>}
              {isRcbExist && (
                <View style={styles.DataFieldWrapper}>
                  <CustomText style={styles.TotalText}>Total amount with Bonus</CustomText>
                  <CustomText style={styles.AmountText}>₹ {totalAmount}</CustomText>
                </View>
              )}
            </View>
            </ScrollView>
          </View>
          )}
          {isFtd && isRcbExist ? (
            <View>
              <View style={styles.FtdImageContainer}>
                <CustomImage source={images['image_bonus_kyc']} style={styles.FtdImage} />
                <View style={styles.FdtTextContainer}>
                  <CustomText style={styles.VerifyPanTitleText}>
                    {translate('bonusModal.verifyPanTitle').replace('__DOC__', ftdDocType)}
                    <View style={styles.CashIconContainer}>
                      <CustomImage source={images['image_bonus_cash']} style={styles.CashIcon} />
                    </View>
                    {translate('bonusModal.bonus').replace('__BONUS__', rcb)}
                  </CustomText>
                  <CustomText style={styles.VerifyPanDescText}>
                    <CustomText style={[styles.VerifyPanDescText, styles.BoldText]}>
                      {translate('bonusModal.cashBonus').replace('__BONUS__', rcb)}
                    </CustomText>
                    {translate('bonusModal.willBeCredited').replace('__DOC__', ftdDocType)}
                  </CustomText>
                </View>
              </View>
              <View style={styles.DisclaimerContainer}>
                <View style={styles.NoteContainer}>
                  <CustomText style={styles.NoteBold}>{translate('bonusModal.note')}:</CustomText>
                  <CustomText numberOfLines={1} style={styles.Note}>
                    {translate('bonusModal.disclaimer')}
                  </CustomText>
                </View>
              </View>
              <View style={styles.FtdButtonContainer}>
                <CustomTouchableOpacity onPress={onCashierPress} style={styles.FtdCashierButton}>
                  <CustomText style={styles.FtdCashierButtonText}>CASHIER</CustomText>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity onPress={onVerifyDocPress} style={styles.FtdPanButton}>
                  <CustomText style={styles.FtdPanButtonText}>{`VERIFY ${ftdDocType} TO CLAIM`}</CustomText>
                </CustomTouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.ButtonWrapper}>
              {paymentStatus === PAYMENT_STATUS.SUCCESS ? (
                <CustomTouchableOpacity onPress={onCashierPress} style={styles.LobbyButton}>
                  <CustomText style={styles.LobbyButtonText}>CASHIER</CustomText>
                </CustomTouchableOpacity>
              ) : (
                <>
                  <CustomTouchableOpacity
                    onPress={paymentStatus === PAYMENT_STATUS.FAILED ? onTryAgainPress : goToSupport}
                    style={styles.StartPlayingButton}
                  >
                    <CustomText style={styles.StartPlayingText}>
                      {paymentStatus === PAYMENT_STATUS.FAILED ? 'TRY AGAIN' : 'Chat with us'}
                    </CustomText>
                  </CustomTouchableOpacity>
                  <View style={styles.InnerContainer}>
                    <CustomTouchableOpacity onPress={goToFaq} style={styles.FaqButton}>
                      <CustomText style={styles.LobbyButtonText}>View FAQs</CustomText>
                    </CustomTouchableOpacity>
                    <CustomTouchableOpacity
                      onPress={paymentStatus === PAYMENT_STATUS.FAILED ? goToSupport : onCashierPress}
                      style={styles.PaymentStatusButton}
                    >
                      <CustomText style={styles.LobbyButtonText}>
                        {paymentStatus === PAYMENT_STATUS.FAILED ? 'Chat with us' : 'Cashier'}
                      </CustomText>
                    </CustomTouchableOpacity>
                  </View>
                </>
              )}
            </View>
          )}
        </View>
      )}
    </View>
  )
})
