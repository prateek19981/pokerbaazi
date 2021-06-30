import React, { useEffect } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { LoadProgress, LottieView, ScreenHeader, CardView } from '@components'
import { styles } from './cashier-payment-status.styles'
import { useStores } from '@models'
import paymentFailed from './assets/payment-failed.json'
import paymentSucces from './assets/payment-success.json'
import paymentPending from './assets/payment-pending.json'
import { useNavigation } from '@react-navigation/native'
import PaymentReciet from './assets/payment-transfer-failed.svg'
import { convertNumberToCommasKLC } from '@utils'
import { URL } from '../static-screen-urls'
const ScreenID = 'Cashier.PaymentStatus'

enum PAYEMTN_STATUS {
  SUCESS = 'success',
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
    case PAYEMTN_STATUS.SUCESS: return paymentSucces
    case PAYEMTN_STATUS.FAILED: return paymentFailed
    default: return paymentPending
  }
}

export const CahierPaymentStatus = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const {
    amount,
    fetchPaymentStatus,
    isGettingPaymentStatus,
    paymentStatusInfo,
    paymentStatusRetryCount,
    preFetchPaymentStatus,
    paymentParameters,
    lastTransactions,
    updateAppliedDepositCode
  } = rootStore.PaymentStore
  const { selectedPaymentMethod, appliedDepositCode } = lastTransactions[paymentParameters.txnid] || {}
  const { depositCode, totalAmount, depositCodeDesc, rcb, tickets } = paymentStatusInfo
  const paymentStatus = paymentStatusInfo.paymentStatus.toLowerCase()
  const lottieSource = getLottieSource(paymentStatus)
  const totalTickets = tickets.length || 0

  useEffect(() => {
    preFetchPaymentStatus()
    const fetchInternal = setTimeout(() => {
      fetchPaymentStatus(ScreenID)
    }, 5000)

    return () => {
      clearInterval(fetchInternal)
    }
  }, [])

  const onStratPlaying = () => {
    navigation.navigate('Home')
  }

  const onTryAgain = () => {
    updateAppliedDepositCode(appliedDepositCode)
    navigation.navigate('CashierAddCash')
  }

  const onToCashier = () => {
    navigation.navigate('Cashier')
  }

  const goToFaq = () => {
    navigation.navigate('BrowserView', { uri: URL.NEED_HELP, title: 'FAQs' })
  }

  const goToSupport = () => {
    navigation.navigate('BrowserView', { uri: URL.SUPPORT, title: 'Need Help' })
  }

  const onGotoLobby = () => {
    navigation.navigate('Home')
  }

  const isRcbExist = !!(rcb + '').trim()
  return (
    <View style={styles.FullFlex}>
      <ScreenHeader
        title={paymentStatus ? `Payment  ${paymentStatus}` : 'Updating status'}
        leftComponent={<View/>}
      />
      {isGettingPaymentStatus ? (
        <LoadProgress visible={true}/>
      ) : (
        <View style={styles.FullFlex}>
          {paymentStatus === PAYEMTN_STATUS.SUCESS ? (
            <View style={styles.CenterFlex}>
              <LottieView style={styles.LottieView} source={lottieSource} loop={true} autoPlay={true}/>
            </View>
          ) : (
            <View style={styles.Container}>
              <CardView style={styles.RefernceCard}>
                <PaymentReciet/>
                <Text style={styles.IdText}>{`Reference ID - ${paymentParameters.txnid}`}</Text>
                {![PAYEMTN_STATUS.SUCESS, PAYEMTN_STATUS.FAILED].includes(paymentStatus) && (
                  <Text style={styles.PendingText}>It might take 2-3 hours for the payment to be processed.</Text>
                )}
              </CardView>
              <CardView style={styles.PaymentInfoContainer}>
                {[
                  { title: 'Net Amount', value: `₹${convertNumberToCommasKLC(amount, false, true)}` },
                  { title: 'Deposit Method', value: paymentMethods[selectedPaymentMethod] }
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
          {(paymentStatus === PAYEMTN_STATUS.SUCESS && !!depositCode) && (
            <View style={styles.SuccessInfoContainer}>
              <Text style={styles.OfferText}>{`Offer Code: ${depositCode}`}</Text>
              {totalTickets > 0 && (
                <View style={styles.DataFieldWrapper}>
                  <Text style={styles.BonusText}>{`+${totalTickets} Ticket${totalTickets > 1 ? 's' : ''}: ${tickets.join(', ')}`}</Text>
                </View>
              )}
              {totalTickets > 0 && (
                <Text style={styles.BonusDefineText}>
                  {totalTickets > 1 ? 'These tickets have been added to your account' : 'This ticket has been added to your account'}
                </Text>
              )}
              {isRcbExist && (
                <View style={styles.DataFieldWrapper}>
                  <Text style={styles.BonusText}>{depositCodeDesc}</Text>
                  <Text style={styles.AmountText}>₹ {rcb}</Text>
                </View>
              )}
              {isRcbExist && (
                <Text style={styles.BonusDefineText}>This amount will be credited as Bonus</Text>
              )}
              {isRcbExist && (
                <View style={styles.DataFieldWrapper}>
                  <Text style={styles.TotalText}>Total amount with Bonus</Text>
                  <Text style={styles.AmountText}>₹ {totalAmount}</Text>
                </View>
              )}
            </View>
          )}
          <View style={styles.ButtonWrapper}>
            {paymentStatus === PAYEMTN_STATUS.SUCESS ? (
              <TouchableOpacity onPress={onToCashier} style={styles.LobbyButton}>
                <Text style={styles.LobbyButtonText}>CASHIER</Text>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity onPress={paymentStatus === PAYEMTN_STATUS.FAILED ? onTryAgain : goToSupport} style={styles.StartPlayingButton}>
                  <Text style={styles.StartPlayingText}>{paymentStatus === PAYEMTN_STATUS.FAILED ? 'TRY AGAIN' : 'NEED HELP ?'}</Text>
                </TouchableOpacity>
                <View style={{ flexDirection: 'row', marginTop: 15 }}>
                  <TouchableOpacity onPress={goToFaq} style={[styles.LobbyButton, styles.FullFlex]}>
                    <Text style={styles.LobbyButtonText}>View FAQs</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={paymentStatus === PAYEMTN_STATUS.FAILED ? goToSupport : onToCashier} style={[styles.LobbyButton, styles.LeftSpace, styles.FullFlex]}>
                    <Text style={styles.LobbyButtonText}>{paymentStatus === PAYEMTN_STATUS.FAILED ? 'Need Help ?' : 'Cashier'}</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      )}
    </View>
  )
})
