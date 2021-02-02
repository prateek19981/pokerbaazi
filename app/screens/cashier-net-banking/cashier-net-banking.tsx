import React, { useCallback, useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { BetterInput, LoadProgress, ScreenHeader, useToaster } from '@components'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './cashier-net-banking.styles'
import { convertNumberToCommasKLC, Device } from '@utils'
import { FlatList, ScrollView, Text, View, TouchableOpacity, TextInput } from 'react-native'
import { colors, Icon } from '@theme'

const ScreenId = 'Cashier.NetBanking'
const ITEM_HEIGHT = 56
interface CashierNetBankingProps {}

export const CashierNetBanking: React.FunctionComponent<CashierNetBankingProps> = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const {
    amount,
    paymentMethods,
    updateSelectedNetBankingOption,
  } = rootStore.PaymentStore
  const { netBankingStore } = paymentMethods

  useToaster(ScreenId, rootStore.PaymentStore)

  const onItemPress = (item, index) => {
    const { value, label } = item
    updateSelectedNetBankingOption({ value, label })
    navigation.goBack()
  }

  const renderItem = useCallback(({ item, index }) => {
    const { label } = item
    return (
      <TouchableOpacity style={styles.BankNameContainer} onPress={() => onItemPress(item, index)}>
        <Text>{label}</Text>
        <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
      </TouchableOpacity>
    )
  }, [])

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  const onChangeText = (text) => {
    netBankingStore.searhBank(text)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Net Banking'} />
      <View style={styles.AddAmountContainer}>
        <Text style={styles.AddAmountText}>Amount to be added</Text>
        <Text style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, false, true)}</Text>
      </View>
      <View style={styles.SearchBoxContainer}>
        <TextInput value={netBankingStore.searchedText} style={styles.SearchInput} placeholder={'Search for bank'} onChangeText={onChangeText} />
        <TouchableOpacity onPress={netBankingStore.clearBankSearch}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </TouchableOpacity>
      </View>
      <FlatList
        data={netBankingStore.searchedBankList()}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
