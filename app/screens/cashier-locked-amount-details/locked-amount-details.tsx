import * as React from 'react'
import { ActivityIndicator, FlatList, ScrollView, Text, View } from 'react-native'
import { CardView, LoadProgress, ScreenHeader, useToaster } from '@components'
import { convertNumberToCommasKLC, Device } from '@utils'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './locked-amount-details.styles'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useCallback, useEffect } from 'react'
import moment from 'moment'

const ScreenID = 'Cashier.LockedAmount'

const ITEM_HEIGHT = 221

export interface LockedAmountDetailProps {}

export const LockedAmountDetail: React.FunctionComponent<LockedAmountDetailProps> = observer(props => {
  const rootStore = useStores()
  const { getLockedAmountDetails, deposit, totalCashBal, isLockedAmountDetailsLoading } = rootStore.LockedAmountStore

  useToaster(ScreenID, rootStore.LockedAmountStore)

  useEffect(() => { getLockedAmountDetails(ScreenID) }, [])

  const data = deposit
  const renderItem = useCallback(({ item, index }) => {
    return (
      <CardView key={index} style={styles.CardContainer}>
        <View style={styles.TopContainer}>
          <View>
            <Text style={styles.NotificationHeaderText}>
              Amount: ₹{convertNumberToCommasKLC(item.depositAmount, false, true)}
            </Text>
            <Text style={styles.DateTimeHeaderText}>{moment(item.date).format('Do MMM, YYYY HH:mm:ss')}</Text>
          </View>
          <View style={styles.Center}>
            {/* <Text style={styles.CodeTitleText}>Code Used</Text> */}
            <Text style={styles.CodeText}>{item.codeUsed ? item.codeUsed : 'No CODE'}</Text>
          </View>
        </View>
        <View style={styles.DetailMainContainer}>
          <View style={styles.DetailRow}>
            <View style={styles.DetailTextContainer}>
              <Text style={styles.DetailText}>Coins to be earned:</Text>
              <Text style={styles.DetailAmountText}>{'\u20B9'}{convertNumberToCommasKLC(item.coinsEarned, false, true)}</Text>
            </View>
            <View style={styles.DetailTextContainer}>
              <Text style={styles.DetailText}>Balance at the time of deposit:</Text>
              <Text style={[styles.DetailAmountText, styles.RightRowAmount]}>{'\u20B9'}{convertNumberToCommasKLC(item.realBal, false, true)}</Text>
            </View>
          </View>
          <View style={styles.DetailRow}>
            <View style={styles.DetailTextContainer}>
              <Text style={styles.DetailText}>Coins made since last deposit:</Text>
              <Text style={styles.DetailAmountText}>{'\u20B9'}{convertNumberToCommasKLC(item.lastDepositCoins, false, true)}</Text>
            </View>
            <View style={styles.DetailTextContainer}>
              <Text style={styles.DetailText}>Locked amount:</Text>
              <Text style={[styles.DetailAmountText, styles.RightRowAmount]}>{'\u20B9'}{convertNumberToCommasKLC(item.amountBalance, false, true)}</Text>
            </View>
          </View>
          <View style={styles.DetailRow}>
            <View style={styles.DetailTextContainer}>
              <Text style={styles.DetailText}>Remaining coins to be earned:</Text>
              <Text style={styles.DetailAmountText}>{'\u20B9'}{convertNumberToCommasKLC(item.remainingCoinsEarned, false, true)}</Text>
            </View>
            <View style={styles.DetailTextContainer}>
              <Text style={styles.DetailText}>Amount eligible for withdrawal:</Text>
              <Text style={[styles.DetailAmountText, styles.RightRowAmount]}>{'\u20B9'}{convertNumberToCommasKLC(item.amountWithdrawal, false, true)}</Text>
            </View>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <SafeAreaView style={styles.SafeAreaContainer} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Locked Amount Details'} showBackButton={true} />
      <>
        {isLockedAmountDetailsLoading ? (
          <LoadProgress visible={true}/>
        ) : (
          <>
            {data.length !== 0 && (<Text style={styles.HeaderText}>Last 10 Deposits</Text>)}
            {data.length === 0 ? (
              <View style={[styles.FullFlex, styles.NoDataBox]}>
                <Text style={styles.NoDataText}>No Data Available</Text>
              </View>
            ) : (
              <FlatList
                keyExtractor={(item, index) => (`${item['transId']}${index}`)}
                data={data}
                renderItem={renderItem}
                onEndReached={() => {}}
                getItemLayout={getItemLayout}
              />
            )}
          </>
        )}
      </>
    </SafeAreaView>
  )
})
