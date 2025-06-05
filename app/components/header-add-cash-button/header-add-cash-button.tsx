import React from 'react'
import { ActivityIndicator, ImageStyle, TextStyle, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Device, convertNumberToCommasKLC, images, AudioPlayer } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { IconHeader } from '../icon-header'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { makeStyles } from './header-add-cash-button.style'
import { ViewStyle } from 'react-native'

interface HeaderAddCashButtonProps {
  showBalance?: boolean
  addChipsButtonStyle?: ViewStyle
  amountTextStyle?: TextStyle
  addCashTextStyle?: TextStyle
  amountContainerStyle?: ViewStyle
  addIconWrapper?: ViewStyle
  addIconSize?: number
  showWalletIcon?: boolean
  onPressAddCash?: FunctionType
  addPracticeChips?: FunctionType
}

export const HeaderAddCashButton = observer((props: HeaderAddCashButtonProps) => {
  const navigation = useNavigation()
  const store = useStores()
  const {
    showBalance = false,
    addChipsButtonStyle = {},
    amountContainerStyle = {},
    amountTextStyle = {},
    addCashTextStyle = {},
    addIconSize = 14,
    onPressAddCash = (): void => {
      AudioPlayer.playClickSound()
      navigation.navigate('CashierAddCash')
    },
    addPracticeChips = (): void => {
      store.CashierStore.claimPracticeChips()
    },
    showWalletIcon = true
  } = props || {}
  const { colors } = useTheme()
  const styles = makeStyles(colors)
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
        style={styles.TableRoundButton}
      />
    )
  }

  if (Device.isFull) {
    return (
      <CustomTouchableOpacity testID='header-add-cash' disabled={!isBalanceInitiallyFetched} style={[styles.Container, addChipsButtonStyle]} onPress={onPressAddCash}>
        {showWalletIcon ? <CustomImage source={images.header_wallet} style={styles.WalletImage} /> : null}
        <View style={[styles.AmountContainer, amountContainerStyle]}>
          {
            isBalanceInitiallyFetched
              ? totalBalance > 10
                ? <CustomText style={[styles.AmountText, amountTextStyle]}>₹{convertNumberToCommasKLC(totalBalance, true, false)}</CustomText>
                : <CustomText style={[styles.AmountText, addCashTextStyle]}>ADD CASH</CustomText>
              : <ActivityIndicator size={'small'} color={colors.palette.white} />
          }
        </View>
        <View style={styles.AddIconWrapper}>
          <Icon name={'addition'} color={colors.palette.black} size={addIconSize}/>
        </View>
      </CustomTouchableOpacity>
    )
  } else {
    return (
      <CustomTouchableOpacity disabled={!isBalanceInitiallyFetched} style={[styles.FreeContainer, addChipsButtonStyle]} onPress={addPracticeChips}>
        <View style={styles.ChipIconContainer}>
          <CustomImage style={styles.ChipIcon} source={images.image_chip_icon}/>
        </View>
        <View style={styles.AmountContainer}>
          {
            isBalanceInitiallyFetched
              ? <CustomText style={[styles.AmountText, amountTextStyle]}>{convertNumberToCommasKLC(practiceChips, true, false)}</CustomText>
              : <ActivityIndicator size={'small'}/>
          }
        </View>

        <View style={styles.AddIconWrapper}>
          <Icon name={'addition'} color={colors.palette.black} size={addIconSize}/>
        </View>
      </CustomTouchableOpacity>
    )
  }

})
