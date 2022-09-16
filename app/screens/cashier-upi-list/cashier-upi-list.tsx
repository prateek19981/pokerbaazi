import React, { useCallback, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTextInput, CustomTouchableOpacity, ScreenHeader } from '@components'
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
  const store = useStores()
  const { amount, searchedUpiText } = store.PaymentStore

  const onItemPress = () => { navigation.navigate('CashierAddUpi', { onDeposit }) }

  const renderItem = useRef(({ item }) => {
    return (
      <CustomTouchableOpacity style={styles.BankNameContainer} onPress={onItemPress}>
        <CustomText>{item.name}</CustomText>
        <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
      </CustomTouchableOpacity>
    )
  }).current

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'UPIs'} />
      <View style={styles.AddAmountContainer}>
        <CustomText style={styles.AddAmountText}>Amount to be added</CustomText>
        <CustomText style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
      </View>
      <View style={styles.SearchBoxContainer}>
        <CustomTextInput value={searchedUpiText} style={styles.SearchInput} placeholder={'Search for UPI'} onChangeText={store.PaymentStore.searchUpi} />
        <CustomTouchableOpacity onPress={store.PaymentStore.clearUpiSearch}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </CustomTouchableOpacity>
      </View>
      <FlatList
        data={store.PaymentStore.searchedUpiList}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
