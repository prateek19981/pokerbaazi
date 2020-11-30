import * as React from 'react'
import { ScrollView, Text, Vibration, View } from 'react-native'

import { styles } from './rewards.styles'
import { FilterButtons } from '../real-cash/real-cash'
import { CardView, LoadProgress } from '../../../../components'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useCallback, useEffect } from 'react'
import { useIsFocused } from '@react-navigation/native'
import { tryCatch, type } from 'ramda'
import NetInfo from '@react-native-community/netinfo'

export interface RewardsScreenProps {
}

export const Rewards: React.FunctionComponent<RewardsScreenProps> = observer(props => {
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
      setSelectedIndex('Rewards.setSelectedIndex', 2)
    }
  }, [isFocused])
  const data = transData

  const renderItem = useCallback(({ item, index }) => {
    return (
      <CardView key={index} style={styles.CardContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.leftText}>12113696100620111259</Text>
          <Text style={styles.rightText}>{item.date}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={styles.Content}>
            <Text style={styles.leftText}>Refer A Friend Bonus</Text>
            <Text style={styles.BalanceText}>{'\u20B9'}{item.amount}</Text>
          </View>
          <View style={styles.Content}>
            <Text style={[styles.rightText, { color: colors.palette.green22 }]}>{item.status}</Text>
            <Text style={styles.rightText}>Friend: Baazigar21</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  return (
    <View>
      <ScrollView style={styles.CardsContainer}>
        <View style={{ height: 10 }} />
        {/* {transactionSubTypeData.isWalletTransactionLoading */}
        {/*  ? (<LoadProgress visible={true} />) */}
        {/*  : (data ? renderItem() */}
        {/*    : <Text> No transaction under this section</Text>)} */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  )
})
