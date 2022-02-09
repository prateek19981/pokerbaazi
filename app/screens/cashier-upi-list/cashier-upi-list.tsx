import React, { useCallback } from 'react'
import { FlatList, Text, TextInput, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, ScreenHeader } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'
import { colors, Icon } from '@theme'

import { styles } from './cashier-upi-list.styles'

const ITEM_HEIGHT = 56
interface CashierUPIsListProps {
  route?: any
}

export const CashierUpiList: React.FunctionComponent<CashierUPIsListProps> = observer((props) => {
  const { onDeposit = () => {} } = props.route?.params || {}
  const navigation = useNavigation()
  const rootStore = useStores()
  const {
    amount,
    paymentMethods,
  } = rootStore.PaymentStore
  const { upiStore } = paymentMethods

  const onItemPress = () => { navigation.navigate('CashierAddUpi', { onDeposit }) }

  const renderItem = useCallback(({ item, index }) => {
    const { name } = item
    return (
      <CustomTouchableOpacity style={styles.BankNameContainer} onPress={() => onItemPress(item, index)}>
        <Text>{name}</Text>
        <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
      </CustomTouchableOpacity>
    )
  }, [])

  const onChangeText = (text) => {
    upiStore.searchUpi(text)
  }

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'UPIs'} />
      <View style={styles.AddAmountContainer}>
        <Text style={styles.AddAmountText}>Amount to be added</Text>
        <Text style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, false, true)}</Text>
      </View>
      <View style={styles.SearchBoxContainer}>
        <TextInput value={upiStore.searchedText} style={styles.SearchInput} placeholder={'Search for UPI'} onChangeText={onChangeText} />
        <CustomTouchableOpacity onPress={upiStore.clearUpiSearch}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </CustomTouchableOpacity>
      </View>
      <FlatList
        data={upiStore.searchedUpiList()}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
