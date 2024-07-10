import React from 'react'
import { translate } from '@translate'
import {
  CustomFastText,
  CustomImage,
  CustomPressable,
  CustomView,
  DoubleDeckerCard,
  TooltipWithBottomsheet,
} from '@components'
import { DATE_FORMAT, Device, convertNumberToCommasKLC, getFormattedDate, images, cooldownDaysCalculator, trackEventCleverTap, TRACK_EVENTS, Logger, formatDate } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { styles } from './active-referral-card.styles'
import { CustomDashed } from '../custom-dashed'
import { ActiveReferralCardProps } from '../../../refer-a-friend/refer-a-friend.props'
import { useShare } from '../../../refer-a-friend/hooks'
import { RAF_PLOTLINE_TEST_ID, SHARE_FROM } from '@constants'
import { PrivateBanner } from '../private-banner'
import { getImage } from '@assets'

export const ActiveReferralCard : React.FC<ActiveReferralCardProps> = React.memo((props) => {
  const { activeReferralItem, isPrivateBannerVisible, index, extraBottomPadding } = props
  const store = useStores()
  const { info = {} } = store.AppStaticConfigStore?.rafConfig || {}
  const { isReferrer, isReferree, } = store?.ReferralStore  || {}
  const {
    userName,
    signUpDate,
    lastActive,
    weeklyEarnings,
    totalEarnings,
    inactivityReason,
  } = activeReferralItem || {}
  const rupeeSymbol = translate(`common.rupee`)
  const { onWhatsAppShare, onShare } = useShare()
  const lastActiveDiffInDays = Math.abs(cooldownDaysCalculator(formatDate(new Date(lastActive),DATE_FORMAT.YYYY_MM_DD)))
  const isLastActiveToday = lastActiveDiffInDays === 0
  const lastActiveNotTodayText = lastActiveDiffInDays + translate(lastActiveDiffInDays > 1 ? `referAndEarn.daysAgo`: `referAndEarn.dayAgo`) 
  const signUpText = `${translate(`referAndEarn.signupDate`)}${getFormattedDate(signUpDate, DATE_FORMAT.MMM_DD_YYYY)}`
  const weeklyEarningsText = weeklyEarnings
    ? rupeeSymbol + convertNumberToCommasKLC(weeklyEarnings, true, true)
    : translate(`referAndEarn.na`)
  const totalEarningsText = rupeeSymbol + convertNumberToCommasKLC(totalEarnings, true, true)
  const referMessage = translate(`inviteAndEarn.referRAFCardMessage`)
  const customStyle =  extraBottomPadding ? styles.ActiveCardCustomPaddingStyle : styles.ActiveCardCustomStyle

  const onPressRemind = () => { 
    onWhatsAppShare(store, referMessage ) 
    try {
      trackEventCleverTap( TRACK_EVENTS.RAF_REMIND_BUTTON, store.AuthStore, {
        isReferree,
        isReferrer,
        screenName: store.NavigationState.currentRouteName || "",
        mode: 'whatsapp'
        }, true,  true )
    } catch (error) {
      Logger.log('[RAF] on press remind error', JSON.stringify(error))
    }
  }
  const onPressShare = () => { 
    onShare( store, referMessage, true, SHARE_FROM.CARD)
    try {
      trackEventCleverTap(TRACK_EVENTS.RAF_REMIND_BUTTON, store.AuthStore, {
          isReferree,
          isReferrer,
          screenName: store.NavigationState.currentRouteName || "",
          mode: 'more'
        }, true, true
      )
    } catch (error) {
    }
  }

  const DeckerHeader = () => (
    <CustomView style={styles.ActiveCardTopContainer}>
      <CustomView style={styles.LastActiveTimeContainer}>
        <CustomImage source={images.image_clock_icon} height={8} width={8} style={styles.ClockImage} />
        <CustomFastText style={styles.LastActiveTimeStyle}>{translate(`referAndEarn.lastActive`)}</CustomFastText>
        {isLastActiveToday ? (
          <CustomFastText style={styles.LastActiveGreenValue}>{translate(`referAndEarn.today`)}</CustomFastText>
        ) : (
          <CustomFastText style={styles.LastActiveRedValue}>{lastActiveNotTodayText}</CustomFastText>
        )}
      </CustomView>
    </CustomView>
  )

  const DeckerChildren = () => (
    <>
      <CustomView style={styles.NameAndRewardValueContainer}>
        <CustomFastText style={styles.Name}>{userName}</CustomFastText>
        <CustomFastText style={styles.WeeklyRewardValue}>{weeklyEarningsText}</CustomFastText>
      </CustomView>
      <CustomView style={styles.SignupAndRewardTextContainer}>
        <CustomFastText style={styles.SignUpDate}>{signUpText}</CustomFastText>
        <CustomFastText style={styles.WeeklyRewardText}>{translate(`referAndEarn.weeklyRewards`)}</CustomFastText>
      </CustomView>
      <CustomView style={styles.DashInDoubleDecker}>
        <CustomDashed bgColor={colors.palette.greyD3D} width={Device.windowWidth - 64} />
      </CustomView>
      <CustomView style={styles.BottomContainer}>
        <CustomView testID={RAF_PLOTLINE_TEST_ID.ACTIVE_CARD_EARNING} style={styles.TotalEarningDetailsContainer}>
          <CustomImage source={images.image_cash_icon} height={28} width={28} />
          <CustomView style={styles.TotalEarningContainer}>
            <CustomFastText style={styles.TotalEarningValue}>{totalEarningsText}</CustomFastText>
            <CustomView style={styles.TotalEarningTextContainer}>
              <CustomFastText style={styles.TotalEarningText}>{translate(`referAndEarn.cardTotalEarnings`)}</CustomFastText>
              <TooltipWithBottomsheet
                  header={info?.activeCardTotalEarning?.title}
                  message={info?.activeCardTotalEarning?.description}
                  imageSource={getImage('image_raf_info_banner')}
                  iconColor={colors.palette.grey9A}
                />
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomPressable style={styles.ShareContainer} onPress={onPressShare}>
          <CustomImage source={images.image_blue_share} height={16} width={16} />
        </CustomPressable>
        <CustomPressable testID={RAF_PLOTLINE_TEST_ID.ACTIVE_CARD_REMIND} style={styles.RemindContainer} onPress={onPressRemind}>
          <CustomImage source={images.image_whatsapp} height={16} width={16} />
          <CustomFastText style={styles.RemindText}>{translate(`referAndEarn.remind`)}</CustomFastText>
        </CustomPressable>
      </CustomView>
      {!!inactivityReason && <CustomView style= {styles.InactivityReasonContainer}>
        <CustomFastText style= {styles.InactivityReasonText}>{`${inactivityReason}`}</CustomFastText>
      </CustomView>
      }
    </>
  )
  return (
    <>
      <DoubleDeckerCard
        testId={`${RAF_PLOTLINE_TEST_ID.ACTIVE_CARD}${index}`}
        mainInfoComponent={<DeckerChildren />}
        topContainerComponent={<DeckerHeader />}
        customStyles={customStyle}
      />
      {!!isPrivateBannerVisible && <PrivateBanner/>}
    </>
  )
})
