import React, { useRef } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomImageBackground, CustomText } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, fixedToDecimal, formatDate, images, ScrollView } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { PersonalisedTargetExpiredTargetMilestoneList } from './components/personalised-targets-expired-target-milestone-list/personalised-targets-expired-target-milestone-list'
import { PersonalisedTargetClaimDetail } from './components/personalised-targets-target-claim-detail/personalised-targets-target-claim-detail'

import { makeStyles } from './personalised-targets-expired-target-details.styles'
import { translate } from '@translate'

interface PersonalisedTargetExpiredTargetDetailsProps {
  targetId: number | string
}

export const PersonalisedTargetExpiredTargetDetails: React.FunctionComponent<PersonalisedTargetExpiredTargetDetailsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { targetId = 0 } = props
  const { targetDetails } = store.PersonalisedTargetStore

  const { toDate = '', totalCoinsEarned = 0, totalClaimsCount = 0, totalClaimedPrizeAmount = 0, milestones = [] } = targetDetails

  const renderExpiredTargetMilestone = (item) => {
    return <PersonalisedTargetExpiredTargetMilestoneList {...item} />
  }

  const keyExtractor = useRef((item, index) => `expired-target-${item}-${index}`).current

  return (
    <View style={styles.Flex}>
      <CustomImageBackground resizeMode={'stretch'} source={images.expired_target_header_bg} style={styles.MainBg}>
        <View style={styles.HeaderBg}>
          <View style={styles.ExpiringContainer}>
            <CustomImage source={images['close_circle_icon']} style={styles.CloseIcon} />
            <CustomText style={styles.ExpiringText}>
              {translate('personalisedTarget.expiredOn')}{' '}
              <CustomText style={styles.ExpiryText}>{formatDate(toDate, DATE_FORMAT.DD_MMMM_YYYY)}</CustomText>
            </CustomText>
          </View>
        </View>
        <View style={styles.MarginTop}>
          <CustomText style={styles.PrizeText}>{translate('personalisedTarget.prizeClaimed')}</CustomText>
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
            data={milestones}
            renderItem={renderExpiredTargetMilestone}
            keyExtractor={keyExtractor}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          />
          <View style={styles.DetailView}>
            <CustomText style={styles.CoinText}>COIN DETAILS</CustomText>
            <View style={styles.TargetCoinContainer}>
              <CustomImage source={images['target_coins']} style={styles.TargetCoinImage} />
              <CustomText style={styles.TargetText}>Coins Earned: {addCommasToNumber(fixedToDecimal(totalCoinsEarned, 2, true))}</CustomText>
            </View>
          </View>
          {targetId ? (
            <View style={styles.ClaimDetailView}>
              <PersonalisedTargetClaimDetail targetId={targetId.toString()} />
            </View>
          ) : null}
        </ScrollView>
      </CustomImageBackground>
    </View>
  )
})
