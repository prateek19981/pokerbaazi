import React, { useEffect, useRef } from 'react'
import { Text, View, FlatList } from 'react-native'

import { CustomImage, CustomImageBackground, LoadProgress, ScreenHeader } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, formatDate, images, ScrollView } from '@utils'
import { makeStyles } from './expired-target-details.styles'
import { useTheme } from '@theme'
import { ExpiredTargetMilestoneList } from './components/expired-target-milestone-list/expired-target-milestone-list'
import { TargetClaimDetail } from './components/target-claim-detail/target-claim-detail'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

interface ExpiredTargetDetailsProps {
  route: {params: {targetId: number | string}}
 }

export const ExpiredTargetDetails : React.FunctionComponent<ExpiredTargetDetailsProps> = observer((props) => {
  const store = useStores()
  const params = props.route.params || { targetId: 0 }
  const { targetDetails, isLoadingTargetDetails, milestoneDetails } = store.PersonalisedTargetStore
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { toDate = '', totalCoinsEarned = 0, totalClaimsCount = 0, totalClaimedPrizeAmount = 0 } = targetDetails

  useEffect(() => {
    params?.targetId && store.PersonalisedTargetStore.fetchTargetDetails(params?.targetId)
  }, [params])

  const renderExpiredTargetMilestone = (item) => {
    return <ExpiredTargetMilestoneList {...item} />
  }

  const keyExtractor = useRef((item, index) => `expired-target-${item}-${index}`).current

  const milestoneSeprator = useRef(() => <View style={{
    width: 16
  }} />).current

  return (
        <CustomImageBackground source={images['expired_details_bg']} style={styles.Flex}>
            <ScreenHeader containerStyle={styles.Header} title={'Target Details'} />
            {isLoadingTargetDetails
              ? <LoadProgress visible={true} /> : (
          <>
            <View style={styles.ExpiringContainer}>
                <CustomImage source={images['close_circle_icon']} style={styles.CloseIcon} />
               <Text style={styles.ExpiringText}>
                    Expired on <Text style={styles.ExpiryText}>{formatDate(toDate, DATE_FORMAT.DD_MMMM_YYYY)}</Text>
               </Text>
            </View>
            <View style={styles.MarginTop}>
                <Text style={styles.PrizeText}>Prize claimed</Text>
                <View style={styles.PrizeContainer}>
                    <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.CashImage} />
                    <Text style={styles.ClaimText}>
                        ₹{convertNumberToCommasKLC(totalClaimedPrizeAmount)}
                    </Text>
                </View>
                <View style={styles.ClaimView} />
                <Text style={styles.CountNum}>{totalClaimsCount} <Text style={styles.CountText}>Total Claims Done</Text></Text>
            </View>
            <ScrollView style={styles.ScrollView}>
                <FlatList
                data={milestoneDetails}
                renderItem={renderExpiredTargetMilestone}
                keyExtractor={keyExtractor}
                horizontal
                ItemSeparatorComponent={milestoneSeprator}
                showsHorizontalScrollIndicator={false}
                style={styles.List} />
                <View style={styles.DetailView}>
                    <Text style={styles.CoinText}>
                        COIN DETAILS
                    </Text>
                    <View style={styles.TargetCoinContainer}>
                        <CustomImage source={images['target_coins']} style={styles.TargetCoinImage} />
                        <Text style={styles.TargetText}>
                            Coins Earned: {addCommasToNumber(totalCoinsEarned)}
                        </Text>
                    </View>
                </View>
                {
                  params?.targetId
                    ? <View style={styles.ClaimDetailView}>
                        <TargetClaimDetail targetId={params?.targetId.toString()} />
                    </View> : null
                }
            </ScrollView>
            </>)}
        </CustomImageBackground>
  )
})
