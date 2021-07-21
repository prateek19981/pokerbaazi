import React, { useCallback, useState } from 'react'
import { FlatList, Keyboard, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { colors, Icon } from '@theme'
import { Juspay } from '@services'

import { styles } from './cashier-wallet-list.styles'

const ScreenId = 'Cashier.WalletsList'
const ITEM_HEIGHT = 56
interface CashierWalletsListProps {}

export const CashierWalletList: React.FunctionComponent<CashierWalletsListProps> = observer(() => {
  const rootStore = useStores()
  const [depositInProcess, setDepositProcessStatus] = useState(false)
  const { amount, paymentMethods, depositCash, updateSelectedPaymentMethod, selectedPaymentMode, updateSelectedWallet } = rootStore.PaymentStore
  const { walletStore } = paymentMethods

  const isPayU = selectedPaymentMode === 'payu_seamless'
  const isJuspay = selectedPaymentMode === 'juspay'

  const juspay = Juspay.getInstance()

  const onDeposit = async (cb: (clientAuthToken, orderId) => void) => {
    setDepositProcessStatus(true)
    const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = await depositCash(ScreenId)
    if (clientTokenExpiry > +new Date() && orderId && cb && isJuspay) {
      await cb(clientAuthToken, orderId)
    }
    setDepositProcessStatus(false)
  }

  const onWalletPress = async (wallet) => {
    if (isPayU) updateSelectedWallet(wallet)
    updateSelectedPaymentMethod('wallet')
    await onDeposit(async (clientAuthToken, orderId) => {
      Keyboard.dismiss()
      return await juspay.wallet(orderId, clientAuthToken, wallet.code)
    })
  }

  const renderItem = useCallback(({ item }) => {
    const { name } = item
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
