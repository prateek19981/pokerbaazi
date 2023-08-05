import React from 'react'
import { ActivityIndicator, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Device, convertNumberToCommasKLC, images, AudioPlayer } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { IconHeader } from '../icon-header'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { makeStyles } from './header-add-cash-button.style'

interface HeaderAddCashButtonProps {
  showBalance?: boolean
  addChipsButtonStyle?: any
  amountTextStyle?: any
  addCashTextStyle?: any
  addIconWrapper?: any
  addIconSize?: number
  onPressAddCash?: FunctionType
  addPracticeChips?: FunctionType
}

export const HeaderAddCashButton = observer((props: HeaderAddCashButtonProps) => {
  const navigation = useNavigation()
  const store = useStores()
  const {
    showBalance = false,
    addChipsButtonStyle = {},
    amountTextStyle = {},
    addCashTextStyle = {},
    addIconWrapper = {},
    addIconSize = 12,
    onPressAddCash = () => {
      AudioPlayer.playClickSound()
      navigation.navigate('CashierAddCash')
    },
    addPracticeChips = () => {
      store.CashierStore.claimPracticeChips()
    }
  } = props || {}
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { totalBalance, practiceChips, isBalanceInitiallyFetched } = store.CashierStore

  if (!showBalance) {
    return (
      <IconHeader
        icon="header-wallet"
        color={colors.palette.white}
        onPress={() => {
          AudioPlayer.playClickSound()
          navigation.navigate('LobbyNavigator', { screen: 'Cashier' })
        }}
        size={24}
        style={[styles.TableRoundButton, styles.IconWallet]}
      />
    )
  }

  if (Device.isFull) {
    return (
      <CustomTouchableOpacity testID='header-add-cash' disabled={!isBalanceInitiallyFetched} style={[styles.AddCashButton, addChipsButtonStyle]} onPress={onPressAddCash}>
        {isBalanceInitiallyFetched ? (
          totalBalance > 10
            ? <CustomText style={[styles.AmountText, amountTextStyle]}>₹{convertNumberToCommasKLC(totalBalance, true, false)}</CustomText>
            : <CustomText style={[styles.AddCashText, addCashTextStyle]}>ADD CASH</CustomText>
        ) : (
          <View style={styles.LoaderContainer}>
            <ActivityIndicator size={'small'} color={colors.inverseLoaderColor} />
          </View>
        )}
        <View style={[styles.AddIconWrapper, addIconWrapper]}>
          <Icon name={'addition'} color={colors.palette.white} size={addIconSize}/>
        </View>
      </CustomTouchableOpacity>
    )
  } else {
    return (
      <CustomTouchableOpacity disabled={!isBalanceInitiallyFetched} style={[styles.AddChipsButton, addChipsButtonStyle]} onPress={addPracticeChips}>
        <CustomImage style={styles.ChipIcon} source={images['image_chip']}/>
        {isBalanceInitiallyFetched ? (
          <CustomText style={[styles.AmountText, amountTextStyle]}>{convertNumberToCommasKLC(practiceChips, true, false)}</CustomText>
        ) : (
          <View style={styles.LoaderContainer}>
            <ActivityIndicator size={'small'}/>
          </View>
        )}
        <View style={styles.AddIconWrapper}>
          <Icon name={'addition'} color={colors.palette.white} size={12}/>
        </View>
      </CustomTouchableOpacity>
    )
  }

})
