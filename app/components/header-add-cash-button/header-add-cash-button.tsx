import React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { makeStyles } from './header-add-cash-button.style'
import { Device, convertNumberToCommasKLC, images, AudioPlayer } from '@utils'
import { Icon, useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { IconHeader } from '../icon-header'
import { CustomImage } from '../custom-image'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

const screenId = 'HeaderAddCashButton'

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
      if (Device.isSchool) {
        navigation.navigate('Cashier')
      } else {
        store.CashierStore.claimPracticeChips(screenId)
      }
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
          navigation.navigate('Cashier')
        }}
        size={24}
        style={[styles.TableRoundButton, styles.IconWallet]}
      />
    )
  }

  if (Device.isFull) {
    return (
      <CustomTouchableOpacity disabled={!isBalanceInitiallyFetched} style={[styles.AddCashButton, addChipsButtonStyle]} onPress={onPressAddCash}>
        {isBalanceInitiallyFetched ? (
          totalBalance > 10
            ? <Text style={[styles.AmountText, amountTextStyle]}>₹{convertNumberToCommasKLC(totalBalance, true, false)}</Text>
            : <Text style={[styles.AddCashText, addCashTextStyle]}>ADD CASH</Text>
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
          <Text style={[styles.AmountText, amountTextStyle]}>{convertNumberToCommasKLC(practiceChips, true, false)}</Text>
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
