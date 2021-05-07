import React, { useEffect } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { LoadProgress, LottieView, ScreenHeader } from '@components'
import { styles } from './cashier-payment-status.styles'
import { useStores } from '@models'
import paymentFailed from './assets/payment-failed.json'
import paymentSucces from './assets/payment-success.json'
import paymentPending from './assets/payment-pending.json'
import { useNavigation } from '@react-navigation/native'

const ScreenID = 'Cashier.PaymentStatus'

enum PAYEMTN_STATUS {
  SUCESS = 'success',
  FAILED = 'failed'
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
  const { fetchPaymentStatus, isGettingPaymentStatus, paymentStatusInfo, paymentStatusRetryCount, preFetchPaymentStatus } = rootStore.PaymentStore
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
    navigation.navigate('Cashier')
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
          <View style={styles.CenterFlex}>
            <LottieView style={styles.LottieView} source={lottieSource} loop={true} autoPlay={true}/>
          </View>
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
              <TouchableOpacity onPress={onStratPlaying} style={styles.StartPlayingButton}>
                <Text style={styles.StartPlayingText}>START PLAYING</Text>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity onPress={onTryAgain} style={styles.StartPlayingButton}>
                  <Text style={styles.StartPlayingText}>TRY AGAIN</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onGotoLobby} style={styles.LobbyButton}>
                  <Text style={styles.LobbyButtonText}>LOBBY</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      )}
    </View>
  )
})
