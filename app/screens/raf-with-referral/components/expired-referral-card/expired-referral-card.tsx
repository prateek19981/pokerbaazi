import React, {  } from 'react'
import { translate } from '@translate'
import { CustomFastText, CustomImage, CustomView } from '@components'
import { DATE_FORMAT, convertNumberToCommasKLC, getFormattedDate, images } from '@utils'
import { styles } from './expired-referral-card.styles'
import { ExpiredReferralCardProps } from '../../../refer-a-friend/refer-a-friend.props'

import { RAF_PLOTLINE_TEST_ID } from '@constants'
import { PrivateBanner } from '../private-banner'

export const ExpiredReferralCard: React.FC<ExpiredReferralCardProps> = React.memo((props) => {
  const { expiredReferralItem, expiredEarningsCount, isExpiredCardHeaderVisible, isPrivateBannerVisible } = props
  const { userName, totalEarnings, expiredDate } = expiredReferralItem || {}

  const rupeeSymbol = translate('common.rupee')
  const totalEarningsTexts = totalEarnings
    ? rupeeSymbol + convertNumberToCommasKLC(totalEarnings, true, true, true, false, true)
    : translate('referAndEarn.na')
  const signUpText = `${translate('referAndEarn.expiredDate')}${getFormattedDate(expiredDate, DATE_FORMAT.MMM_DD_YYYY)}`
  return (
    <>
      {!!isPrivateBannerVisible && <PrivateBanner />}
      {!!isExpiredCardHeaderVisible && (
        <CustomView testID={RAF_PLOTLINE_TEST_ID.PAST_REFERRAL} style={styles.ExpiredReferralTitleAndImageContainer}>
          <CustomView style={styles.ExpireReferralTitleContainer}>
            <CustomFastText style={styles.ExpiredTitleStyle}>
              {translate('referAndEarn.expiredReferrals')}
              <CustomFastText style={styles.ExpiredCount}>{`(${expiredEarningsCount})`}</CustomFastText>
            </CustomFastText>
          </CustomView>
          <CustomImage source={images.image_expired_referrals} width={146} height={70} />
        </CustomView>
      )}
      <CustomView style={styles.FadeBackground}>
        <CustomView style={styles.ExpiredReffralCard}>
          <CustomView style={styles.NameAndRewardValueContainer}>
            <CustomFastText style={styles.Name}>{userName}</CustomFastText>
            <CustomFastText style={styles.WeeklyRewardValueFaded}>{totalEarningsTexts}</CustomFastText>
          </CustomView>
          <CustomView style={styles.SignupAndRewardTextContainer}>
            <CustomFastText style={styles.SignUpDate}>{signUpText}</CustomFastText>
            <CustomFastText style={styles.WeeklyRewardTextFaded}>{translate('referAndEarn.cardTotalEarnings')}</CustomFastText>
          </CustomView>
        </CustomView>
      </CustomView>
    </>
  )
})
