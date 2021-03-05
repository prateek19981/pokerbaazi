import React, { useCallback, useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { BetterInput, LoadProgress, ScreenHeader, useToaster } from '@components'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './cashier-upi-list.styles'
import { convertNumberToCommasKLC, Device } from '@utils'
import { FlatList, ScrollView, Text, View, TouchableOpacity, TextInput } from 'react-native'
import { colors, Icon } from '@theme'

const ScreenId = 'Cashier.UPIsList'
const ITEM_HEIGHT = 56
interface CashierUPIsListProps {}

export const CashierUpiList: React.FunctionComponent<CashierUPIsListProps> = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const {
    amount,
    paymentMethods,
    updateSelectedUpi,
  } = rootStore.PaymentStore
  const { upiStore } = paymentMethods

  useToaster(ScreenId, rootStore.PaymentStore)

  const onItemPress = (item, index) => {
    updateSelectedUpi(item.code)
    navigation.navigate('CashierAddUpi')
  }

  const renderItem = useCallback(({ item, index }) => {
    const { code, name } = item
    return (
      <TouchableOpacity style={styles.BankNameContainer} onPress={() => onItemPress(item, index)}>
        <Text>{name}</Text>
        <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
      </TouchableOpacity>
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
        <TouchableOpacity onPress={upiStore.clearUpiSearch}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </TouchableOpacity>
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
