import React from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './header-add-cash-button.style'
import { Device, convertNumberToCommasKLC, images } from '@utils'
import { colors, Icon } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { CustomImage } from '../custom-image'

const screenId = 'HeaderAddCashButton'

export const HeaderAddCashButton = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { totalBalance, practiceChips, isBalanceInitiallyFetched } = store.CashierStore
  const { personalInformation } = store.UserStore

  const navigateToCashier = () => {
    if (personalInformation.firstName && personalInformation.firstName !== 'none') {
      navigation.navigate('CashierAddCash')
    } else {
      navigation.navigate('CashierAddName')
    }
  }

  const addPracticeChips = () => {
    store.CashierStore.claimPracticeChips(screenId)
  }

  if (Device.isFree) {
    return (
      <TouchableOpacity disabled={!isBalanceInitiallyFetched} style={styles.AddChipsButton} onPress={addPracticeChips}>
        <CustomImage style={styles.ChipIcon} source={images['image_chip']}/>
        {isBalanceInitiallyFetched ? (
          <Text style={styles.AmountText}>{convertNumberToCommasKLC(practiceChips, true, false)}</Text>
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
      <TouchableOpacity disabled={!isBalanceInitiallyFetched} style={styles.AddCashButton} onPress={navigateToCashier}>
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
  }

})
