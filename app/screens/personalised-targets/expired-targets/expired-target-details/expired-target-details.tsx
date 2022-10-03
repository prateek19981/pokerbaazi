import React, { useEffect, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomImageBackground, CustomText, LoadProgress, ScreenHeader } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, formatDate, images, ScrollView } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { ExpiredTargetMilestoneList } from './components/expired-target-milestone-list/expired-target-milestone-list'
import { TargetClaimDetail } from './components/target-claim-detail/target-claim-detail'

import { makeStyles } from './expired-target-details.styles'

interface ExpiredTargetDetailsProps {
  route: { params: { targetId: number | string } }
}

export const ExpiredTargetDetails: React.FunctionComponent<ExpiredTargetDetailsProps> = observer((props) => {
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

  const MilestoneSeparator = useRef(() => <View style={styles.MilestoneSeparator} />).current

  return (
    <CustomImageBackground source={images.target_details_bg} style={styles.Flex}>
      <ScreenHeader containerStyle={styles.Header} title={'Target Details'} />
      {isLoadingTargetDetails ? (
        <LoadProgress visible={true} />
      ) : (
        <>
          <CustomImageBackground resizeMode={'stretch'} source={images.expired_target_header_bg} style={styles.MainBg}>
            <View style={styles.HeaderBg}>
              <View style={styles.ExpiringContainer}>
                <CustomImage source={images['close_circle_icon']} style={styles.CloseIcon} />
                <CustomText style={styles.ExpiringText}>
                  Expired on <CustomText style={styles.ExpiryText}>{formatDate(toDate, DATE_FORMAT.DD_MMMM_YYYY)}</CustomText>
                </CustomText>
              </View>
            </View>
            <View style={styles.MarginTop}>
              <CustomText style={styles.PrizeText}>Prize claimed</CustomText>
              <View style={styles.PrizeContainer}>
                <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.CashImage} />
                <CustomText style={styles.ClaimText}>₹{convertNumberToCommasKLC(totalClaimedPrizeAmount)}</CustomText>
              </View>
              <View style={styles.ClaimView} />
              <CustomText style={styles.CountNum}>
                {totalClaimsCount} <CustomText style={styles.CountText}>Total Claims Done</CustomText>
              </CustomText>
            </View>
          </CustomImageBackground>
          <CustomImageBackground resizeMode={'stretch'} source={images.td_arc_bg} style={styles.ArcBg}>
            <ScrollView style={styles.ScrollView}>
              <FlatList
                data={milestoneDetails}
                renderItem={renderExpiredTargetMilestone}
                keyExtractor={keyExtractor}
                horizontal={true}
                ItemSeparatorComponent={MilestoneSeparator}
                showsHorizontalScrollIndicator={false}
                style={styles.List}
              />
              <View style={styles.DetailView}>
                <CustomText style={styles.CoinText}>COIN DETAILS</CustomText>
                <View style={styles.TargetCoinContainer}>
                  <CustomImage source={images['target_coins']} style={styles.TargetCoinImage} />
                  <CustomText style={styles.TargetText}>Coins Earned: {addCommasToNumber(totalCoinsEarned)}</CustomText>
                </View>
              </View>
              {params?.targetId ? (
                <View style={styles.ClaimDetailView}>
                  <TargetClaimDetail targetId={params?.targetId.toString()} />
                </View>
              ) : null}
            </ScrollView>
          </CustomImageBackground>
        </>
      )}
    </CustomImageBackground>
  )
})
