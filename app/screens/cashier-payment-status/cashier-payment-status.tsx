import React, { useEffect } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { observer } from 'mobx-react-lite'
import { LoadProgress, LottieView, ScreenHeader } from '@components'
import { styles } from './cashier-payment-status.styles'
import { useStores } from '@models'
import paymentFailed from './assets/payment-failed.json'
import paymentSucces from './assets/payment-success.json'
import paymentPending from './assets/payment-pending.json'
import { NavigationActions } from 'react-navigation'
import { useNavigation } from '@react-navigation/native'

const ScreenID = 'Cashier.PaymentStatus'

const getLottieSource = (status) => {
  switch (status) {
    case 'success': return paymentSucces
    case 'failed': return paymentFailed
    default: return paymentPending
  }
}

export const CahierPaymentStatus = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const { getPaymentStatus, isGettingPaymentStatus, paymentStatusInfo } = rootStore.PaymentStore
  const { paymentStatus } = paymentStatusInfo
  const lottieSource = getLottieSource(paymentStatus)

  useEffect(() => {
    getPaymentStatus(ScreenID)
    const goBackInterval = setTimeout(() => {
      navigation.navigate('Cashier')
    }, 30000)

    return () => {
      clearTimeout(goBackInterval)
    }
  }, [])

  const onStratPlaying = () => {
    navigation.navigate('Cashier')
  }

  const onTryAgain = () => {
    navigation.navigate('Cashier')
  }

  const onGotoLobby = () => {
    navigation.navigate('Cashier')
  }

  return (
    <View style={styles.FullFlex}>
      <ScreenHeader
        title={`Payment  ${paymentStatus || 'Status'}`}
        leftComponent={<View/>}
      />
      {isGettingPaymentStatus ? (
        <LoadProgress visible={true}/>
      ) : (
        <View style={styles.FullFlex}>
          <View style={styles.CenterFlex}>
            <LottieView style={styles.LottieView} source={lottieSource} loop={false}/>
          </View>
          <View style={styles.ButtonWrapper}>
            {paymentStatus === 'success' ? (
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
