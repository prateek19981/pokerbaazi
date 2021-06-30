import React, { useCallback, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { LoadProgress, ScreenHeader } from '@components'
import { styles } from './cashier-net-banking.styles'
import { convertNumberToCommasKLC } from '@utils'
import { FlatList, Keyboard, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { colors, Icon } from '@theme'
import { Juspay } from '@services'

const ScreenId = 'Cashier.NetBanking'
const ITEM_HEIGHT = 56
interface CashierNetBankingProps {}

export const CashierNetBanking: React.FunctionComponent<CashierNetBankingProps> = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const juspay = Juspay.getInstance()

  const [depositInProcess, setDepositProcessStatus] = useState(false)
  const { amount, paymentMethods, depositCash, updateSelectedPaymentMethod } = rootStore.PaymentStore
  const { netBankingStore } = paymentMethods

  const onDeposit = async (cb = (clientAuthToken, orderId) => {}) => {
    setDepositProcessStatus(true)
    const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = await depositCash(ScreenId)
    if (clientTokenExpiry > +new Date() && orderId) {
      const juspayResponse = await cb(clientAuthToken, orderId)
    }
    setDepositProcessStatus(false)
  }

  const onNetBankingPress = async (bank) => {
    updateSelectedPaymentMethod('netbanking')
    await onDeposit(async (clientAuthToken, orderId) => {
      Keyboard.dismiss()
      const data = await juspay.netBanking(orderId, clientAuthToken, bank.value)
      return data
    })
  }

  const renderItem = useCallback(({ item, index }) => {
    const { label } = item
    return (
      <TouchableOpacity style={styles.BankNameContainer} onPress={() => onNetBankingPress(item)}>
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
      {depositInProcess && (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
      )}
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
