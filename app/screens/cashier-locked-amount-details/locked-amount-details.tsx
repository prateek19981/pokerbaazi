import * as React from 'react'
import { useCallback, useEffect } from 'react'
import { FlatList, Text, View } from 'react-native'
import { CardView, CustomSafeAreaView, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, formatDate, images } from '@utils'
import { makeStyles } from './locked-amount-details.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/native'

const screenId = 'Cashier.LockedAmount'

const ITEM_HEIGHT = 221

export interface LockedAmountDetailProps {}

export const LockedAmountDetail: React.FunctionComponent<LockedAmountDetailProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const rootStore = useStores()
  const { getLockedAmountDetails, deposit, totalCashBal, isLockedAmountDetailsLoading } = rootStore.LockedAmountStore

  useEffect(() => { getLockedAmountDetails(screenId) }, [])

  const data = deposit
  const renderItem = useCallback(({ item, index }) => {
    return (
      <CardView key={index} style={styles.CardContainer}>
        <View style={styles.TopContainer}>
          <View>
            <Text style={styles.NotificationHeaderText}>
              Amount: ₹{convertNumberToCommasKLC(item.depositAmount, false, true)}
            </Text>
            <Text style={styles.DateTimeHeaderText}>{formatDate(item.date, DATE_FORMAT.Do_MMM_YYYY_HH_mm_ss)}</Text>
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

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noDataFound`)}
      actionText={translate(`emptyStateMessages.actionTextGoBack`)}
      onPress={() => { navigation.goBack() }}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <CustomSafeAreaView style={styles.SafeAreaContainer} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Locked Amount Details'} showBackButton={true} />
      <>
        {isLockedAmountDetailsLoading ? (
          <LoadProgress visible={true}/>
        ) : (
          <>
            {data.length !== 0 && (<Text style={styles.HeaderText}>Last 10 Deposits</Text>)}
            <FlatList
              keyExtractor={(item, index) => (`${item['transId']}${index}`)}
              data={data}
              renderItem={renderItem}
              onEndReached={() => {}}
              getItemLayout={getItemLayout}
              ListEmptyComponent={listEmptyComponent}
            />
          </>
        )}
      </>
    </CustomSafeAreaView>
  )
})
