import { CustomFastText, CustomImage, CustomScrollView, CustomText, CustomView, IconAvatar, LoadProgress } from '@components'
import { ACTIVE_AVATAR, FOCUSED_TAB_LABEL, RAF_PLOTLINE_TEST_ID, RAF_TAB_NAMES } from '@constants'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/native'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images, TRACK_EVENTS } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { RewardsHeader } from '../raf-with-referral/components'
import { RAFScreenFaq } from '../refer-a-friend/components'
import { RefreeRewardCard } from './components'

import { makeStyles } from './raf-referred-by.styles'

export const RAFReferredBy = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [isLoading, setIsLoading] = useState(true)

  const { refreeFAQs = [], info = {} } = store.AppStaticConfigStore?.rafConfig || {}
  const tooltipInfo = info?.referredByTotalEarning

  const {
    fetchReferredByInfo,
    pendingRewards,
    referrerInfo,
    lifetimeEarningLimitReachedReferredBy,
    maxEarningLimitReferredBy,
    updateFocusedRAFTab
  } = store?.ReferralStore || {}

  const {
    referredBy = '',
    totalEarnings = 0,
    totalDailyEarnings = 0,
    referrerAvatar,
    expiringOn = null,
    activeAvatar = ACTIVE_AVATAR.INTERNAL,
    avatarExternalImage = ''
  } = referrerInfo || {}

  const hasData = referrerInfo || pendingRewards
  const isReferreeExpired = Boolean(expiringOn)
  const expiryDate = isReferreeExpired ? formatDate(expiringOn, DATE_FORMAT.DD_MMM_YYYY) : ''
  const referredYouText = translate('referAndEarn.referredYou').replace('USERNAME', referredBy)
  const referredByMaxExceeded = lifetimeEarningLimitReachedReferredBy
    ? `${translate('referAndEarn.expiredBenefits')}${translate('common.rupee')}${convertNumberToCommasKLC(maxEarningLimitReferredBy, true, true, true, false, true)}!`
    : ''

  const fetchReferredByInfoData = async () => {
    try {
      setIsLoading(true)
      await fetchReferredByInfo()
      setIsLoading(false)
    } catch (e) {
      setIsLoading(false)
      console.log('[RAF]', 'error in fetching referred info for RAF', JSON.stringify(e))
    }
  }
  useEffect(() => {
    fetchReferredByInfoData()
  }, [])

  useFocusEffect(
    React.useCallback(() => {
      updateFocusedRAFTab(FOCUSED_TAB_LABEL.RAF_REFERED_BY)
      return () => {
        updateFocusedRAFTab('')
      }
    }, [])
  )

  if (isLoading) {
    return (
      <CustomView style={styles.Container}>
        <LoadProgress/>
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView showsVerticalScrollIndicator={false} bounces={false} contentContainerStyle={styles.ScrollContainer}>
        {!!hasData && <CustomView style={styles.InformationContainer}>

          {totalEarnings > 0 && <RewardsHeader totalEarnings={totalEarnings} tooltipInfo={tooltipInfo} /> }
          {!!referrerInfo && (
            <CustomView style={styles.ReferrerContainer}>
              <CustomView style={ isReferreeExpired ? styles.ReferrerAvatarExpired : styles.ReferrerAvatar}>
                <IconAvatar showRing={false} icon={referrerAvatar} avatarExternalImage={avatarExternalImage} activeAvatar={activeAvatar} style={styles.Icon} />
              </CustomView>
              <CustomView style={styles.ReferrerTextContainer}>
                <CustomText style={styles.ReferrerText}>{referredYouText}</CustomText>
                {
                  isReferreeExpired && <CustomView style={styles.ExpiredTagRed}>
                    <CustomImage source={ images?.image_clock_icon} height={7} width={7}/>
                    <CustomText style={styles.ExpiredText}>{'Expired:'} <CustomText
                      style={styles.ExpiredDaysRed}>{expiryDate}</CustomText></CustomText>
                  </CustomView>
                }
              </CustomView>
            </CustomView>
          )}
          {!isReferreeExpired && (
            <RefreeRewardCard hasEarnings={totalEarnings > 0} rewardValue={pendingRewards?.value || 0} dailyEarnings={totalDailyEarnings} />
          )}
          {
            !!lifetimeEarningLimitReachedReferredBy && <CustomView style={styles.MaxLimitTextContainer}>
              <CustomFastText style={styles.MaxLimitText}>{referredByMaxExceeded}</CustomFastText>
            </CustomView>
          }
        </CustomView>}
        <CustomView testID={RAF_PLOTLINE_TEST_ID.FAQ_CONTAINER_REFERED_BY}>
          <CustomText testID={RAF_PLOTLINE_TEST_ID.FAQ_REFERED_BY} style={styles.FAQTitle}>FAQs</CustomText>
          <RAFScreenFaq faqConfig={refreeFAQs} faqEventName={TRACK_EVENTS.RAF_FAQ_CLICKED} screenName={RAF_TAB_NAMES.REFERRED_BY} />
        </CustomView>
      </CustomScrollView>
    </CustomView>
  )
})
