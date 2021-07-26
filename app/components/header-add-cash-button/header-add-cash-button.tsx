import React from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './header-add-cash-button.style'
import { convertNumberToCommasKLC } from '@utils'
import { colors, Icon } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { IconHeader } from '../icon-header'

interface HeaderAddCashButtonProps {
  showBalance?: boolean
}

export const HeaderAddCashButton = observer((props: HeaderAddCashButtonProps) => {
  const { showBalance = false } = props || {}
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

  if (!showBalance) {
    return (
      <IconHeader
        icon="header-wallet"
        color={colors.palette.white}
        onPress={() => navigation.navigate('Cashier')}
        size={24}
        style={[styles.TableRoundButton, styles.IconWallet]}
      />
    )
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
