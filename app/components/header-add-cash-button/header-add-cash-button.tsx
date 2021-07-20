import React from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './header-add-cash-button.style'
import { convertNumberToCommasKLC } from '@utils'
import { colors, Icon } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

export const HeaderAddCashButton = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { totalBalance, isBalanceInitiallyFetched } = store.CashierStore
  const { personalInformation } = store.UserStore

  const navigateToCashier = () => {
    if (personalInformation.firstName && personalInformation.firstName !== 'none') {
      navigation.navigate('CashierAddCash')
    } else {
      navigation.navigate('CashierAddName')
    }
  }

  return (
    <TouchableOpacity disabled={!isBalanceInitiallyFetched} style={styles.AddCashButton} onPress={() => navigateToCashier()}>
      {isBalanceInitiallyFetched ? (
        <Text style={styles.AmountText}>₹{convertNumberToCommasKLC(totalBalance, true, false)}</Text>
      ) : (
        <View style={styles.LoaderContainer}>
          <ActivityIndicator size={'small'}/>
        </View>
      )}
      <View style={styles.AddIconWrapper}>
        <Icon name={'addition'} color={colors.palette.white} size={12}/>
      </View>
    </TouchableOpacity>
  )
})
