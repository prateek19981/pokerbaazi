import React, { useEffect, useRef, useState } from 'react'
import { AppState, AppStateStatus, TouchableOpacity, View } from 'react-native'
import { styles } from './my-earnings.styles'
import { MyEarningsProps } from '../../types'
import { convertNumberToCommasKLC, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { CustomLottieView, CustomText, Icon } from '@components'
import { EarningTile } from '../earning-tile/earning-tile'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/core'
import { TransactionType, TransactionsConfig } from '@constants'
import { useStores } from '@models'
import { Lotties } from '@assets'

export const MyEarnings: React.FC<MyEarningsProps> = ({ totalEarnings, currentDayEarnings, currentWeekEarnings, currentMonthEarnings }) => {
  const navigation = useNavigation()
  const store = useStores()

  const [appState, setAppState] = useState(AppState.currentState)
  const lottieRef = useRef(null)

  useEffect(() => {
    const appStateSubscription = AppState.addEventListener('change', handleAppStateChange)
    return () => {
      appStateSubscription.remove()
    }
  })

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (appState.match(/inactive|background/) && nextAppState === 'active') {
      if (lottieRef.current) {
        lottieRef.current.play()
      }
    }
    setAppState(nextAppState)
  }

  const handlePress = () => {
    trackEventCleverTap(TRACK_EVENTS.MY_LEADERBOARD_WITHDRAW_WINNINGS_CLICKED, store.AuthStore, {}, true)
    navigation.navigate('CashierTransactions', {
      screen: TransactionsConfig[TransactionType.LEADERBOARD].title,
    })
  }

  return (
    <View style={styles.Container}>
      <View style={[styles.UpperContainer, styles.FlexRow]}>
        <View>
          <CustomText style={styles.EarningsText}>My Earnings</CustomText>
          <CustomText style={styles.Earning}>
            {translate('common.rupee')} {convertNumberToCommasKLC(totalEarnings, true, false)}
          </CustomText>
          <CustomText style={styles.EarningsInfo}>Earnings since March 2022</CustomText>
        </View>

        <CustomLottieView ref={lottieRef} style={styles.CoinAnimation} source={Lotties.LeaderboardRupee} autoPlay={true} loop={true} />
      </View>
      <View style={styles.LowerContainer}>
        <EarningTile amount={currentDayEarnings} title="Today" />
        <EarningTile amount={currentWeekEarnings} title="This week" />
        <EarningTile amount={currentMonthEarnings} title="This month" />
      </View>
      <TouchableOpacity style={styles.FlexRowInfo} activeOpacity={0.7} onPress={handlePress}>
        <CustomText style={styles.WinningLedger}>{'Winning Ledger'}</CustomText>
        <Icon name={'ios-arrow-forward'} style={styles.ForwardArrow} />
      </TouchableOpacity>
    </View>
  )
}
