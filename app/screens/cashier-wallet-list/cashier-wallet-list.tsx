import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { ScreenHeader } from '@components'
import { styles } from './cashier-wallet-list.styles'
import { convertNumberToCommasKLC } from '@utils'
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { colors, Icon } from '@theme'

const ScreenId = 'Cashier.WalletsList'
const ITEM_HEIGHT = 56
interface CashierWalletsListProps {}

export const CashierWalletList: React.FunctionComponent<CashierWalletsListProps> = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const {
    amount,
    paymentMethods,
    updateSelectedWallet,
    selectedPaymentMode
  } = rootStore.PaymentStore
  const { walletStore } = paymentMethods

  const onItemPress = (item, index) => {
    updateSelectedWallet(item.code)
    navigation.goBack()
  }

  const renderItem = useCallback(({ item, index }) => {
    const { code, logo, name } = item
    // if (code && code.toLowerCase() === 'paytm') {
    //   return null
    // }
    return (
      <TouchableOpacity style={styles.BankNameContainer} onPress={() => onItemPress(item, index)}>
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
