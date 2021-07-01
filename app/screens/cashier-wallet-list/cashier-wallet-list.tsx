import React, { useCallback, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { LoadProgress, ScreenHeader } from '@components'
import { styles } from './cashier-wallet-list.styles'
import { convertNumberToCommasKLC } from '@utils'
import { FlatList, Keyboard, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { colors, Icon } from '@theme'
import { Juspay } from '@services'

const ScreenId = 'Cashier.WalletsList'
const ITEM_HEIGHT = 56
interface CashierWalletsListProps {}

export const CashierWalletList: React.FunctionComponent<CashierWalletsListProps> = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const [depositInProcess, setDepositProcessStatus] = useState(false)
  const { amount, paymentMethods, depositCash, updateSelectedPaymentMethod } = rootStore.PaymentStore
  const { walletStore } = paymentMethods

  const juspay = Juspay.getInstance()

  const onDeposit = async (cb = (clientAuthToken, orderId) => {}) => {
    setDepositProcessStatus(true)
    const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = await depositCash(ScreenId)
    if (clientTokenExpiry > +new Date() && orderId) {
      const juspayResponse = await cb(clientAuthToken, orderId)
    }
    setDepositProcessStatus(false)
  }

  const onWalletPress = async (wallet) => {
    updateSelectedPaymentMethod('wallet')
    await onDeposit(async (clientAuthToken, orderId) => {
      Keyboard.dismiss()
      const data = await juspay.wallet(orderId, clientAuthToken, wallet.code)
      return data
    })
  }

  const renderItem = useCallback(({ item, index }) => {
    const { code, logo, name } = item
    return (
      <TouchableOpacity style={styles.BankNameContainer} onPress={() => onWalletPress(item)}>
        <Text>{name}</Text>
        <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
      </TouchableOpacity>
    )
  }, [])

  const onChangeText = (text) => {
    walletStore.searchWallet(text)
  }

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Wallets'} />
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
        <TextInput value={walletStore.searchedText} style={styles.SearchInput} placeholder={'Search for Wallet'} onChangeText={onChangeText} />
        <TouchableOpacity onPress={walletStore.clearWalletSearch}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </TouchableOpacity>
      </View>
      <FlatList
        data={walletStore.searchedWalletList()}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
