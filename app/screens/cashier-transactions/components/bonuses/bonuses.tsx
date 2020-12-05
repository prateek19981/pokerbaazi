import * as React from 'react'
import { FlatList, ScrollView, Text, View } from 'react-native'

import { styles } from './bonuses.styles'
import { FilterButtons } from '../real-cash/real-cash'
import { CardView, LoadProgress } from '../../../../components'
import { colors } from '@theme'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { useCallback, useEffect } from 'react'
import { convertNumberToCommasKLC } from '@utils'

export interface BonusScreenProps {
}

export const Bonuses: React.FunctionComponent<BonusScreenProps> = () => {
  const rootStore = useStores()
  const isFocused = useIsFocused()
  const {
    getSelectedTransactionType,
    setSelectedIndex,
    transactionTypes,
  } = rootStore.WalletTransactionStore
  const transactionTypeData = getSelectedTransactionType()
  const transactionSubTypeData = transactionTypeData.getSelectedSubTransactionType()
  const { transData, totalPages, isWalletTransactionLoading } = transactionSubTypeData

  useEffect(() => {
    if (isFocused) {
      setSelectedIndex('Bonus.setSelectedIndex', 2)
    }
  }, [isFocused])

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = item.status === 'Pending' ? 'yellow00' : item.status === 'Approved' ? 'green22' : 'brown73'
    return (
      <CardView style={[styles.CardContainer, index === 0 && { marginTop: 7 }]}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{item.date}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={styles.Content}>
            <Text style={styles.LeftText}>{item.subType}</Text>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
          {/* <View style={styles.Content}>
            <Text style={[styles.RightText, { color: colors.palette[statusColor] }]}>{item.status}</Text>
             <Text style={styles.RightText}>Withdrawal Amount: {'\u20B9'}{convertNumberToCommasKLC(item.balance, false, true)}</Text>
          </View> */}
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = () => {
    if (totalPages > transData.length) {
      transactionSubTypeData.fetchData('Bonus.setSelectedIndex', 'bonus', 50)
    }
  }

  return (
    <View style={styles.Container}>
      {isWalletTransactionLoading && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={isWalletTransactionLoading} />
        </View>
      )}
      <FlatList
        keyExtractor={(item) => (item.transId)}
        // keyExtractor={(item, index) => `${item.transId}`}
        data={transData}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.1}
      />
    </View>
  )
}
