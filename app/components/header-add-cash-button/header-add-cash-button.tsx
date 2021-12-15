import React from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import { makeStyles } from './header-add-cash-button.style'
import { Device, convertNumberToCommasKLC, images } from '@utils'
import { colors, Icon, useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { IconHeader } from '../icon-header'
import { CustomImage } from '../custom-image'

const screenId = 'HeaderAddCashButton'

interface HeaderAddCashButtonProps {
  showBalance?: boolean
  addChipsButtonStyle?: any
  amountTextStyle?: any
}

export const HeaderAddCashButton = observer((props: HeaderAddCashButtonProps) => {
  const { showBalance = false, addChipsButtonStyle = {}, amountTextStyle = {} } = props || {}
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { totalBalance, practiceChips, isBalanceInitiallyFetched } = store.CashierStore

  const navigateToCashier = () => {
    navigation.navigate('CashierAddCash')
  }

  const addPracticeChips = () => {
    store.CashierStore.claimPracticeChips(screenId)
  }

  if (!showBalance) {
    return (
      <IconHeader
        icon="header-wallet"
        color={colors.palette.black}
        onPress={() => navigation.navigate('Cashier')}
        size={24}
        style={[styles.TableRoundButton, styles.IconWallet]}
      />
    )
  }

  if (Device.isFree || Device.isSchool) {
    return (
      <TouchableOpacity disabled={!isBalanceInitiallyFetched} style={[styles.AddChipsButton, addChipsButtonStyle]} onPress={addPracticeChips}>
        <CustomImage style={styles.ChipIcon} source={images['image_chip']}/>
        {isBalanceInitiallyFetched ? (
          <Text style={[styles.AmountText, amountTextStyle]}>{convertNumberToCommasKLC(practiceChips, true, false)}</Text>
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
  } else {
    return (
      <TouchableOpacity disabled={!isBalanceInitiallyFetched} style={[styles.AddCashButton, addChipsButtonStyle]} onPress={navigateToCashier}>
        {isBalanceInitiallyFetched ? (
          <Text style={[styles.AmountText, amountTextStyle]}>₹{convertNumberToCommasKLC(totalBalance, true, false)}</Text>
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
  }
})
