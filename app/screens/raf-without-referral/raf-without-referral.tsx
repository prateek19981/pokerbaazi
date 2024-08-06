import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'

import {
  CustomView,
  CustomScrollView,
  CustomShadowedView,
  CustomImage,
  CustomText,
  LoadProgress,
  TooltipWithBottomsheet,
  ScreenHeader
} from '@components'
import { TRACK_EVENTS, convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { styles } from './raf-without-referral.styles'
import { RewardSlabCard, VideoBanner } from './components'
import { RAFLangToggle, RAFScreenFaq, ShareButtonsFooter } from '../refer-a-friend/components'
import { translate } from '@translate'
import { useFocusEffect } from '@react-navigation/native'
import { FOCUSED_TAB_LABEL, RAF_PLOTLINE_TEST_ID, RAF_TAB_NAMES } from '@constants'
import { getImage } from '@assets'

const convertLocaleKLC = (klc: string|number) => {
  let localeKLC = ''
  localeKLC = String(klc)
  if (localeKLC.includes('K') || localeKLC.includes('L') || localeKLC.includes('Cr')) {
    if (localeKLC.includes('K')) localeKLC = localeKLC.replace('K', ' हज़ार')
    if (localeKLC.includes('L')) localeKLC = localeKLC.replace('L', ' लाख')
    if (localeKLC.includes('Cr')) localeKLC = localeKLC.replace('Cr', ' करोड़')
  }
  return localeKLC
}

export const RAFWithoutReferral: React.FC<RAFWithoutReferralProps> = observer((props) => {
  const store = useStores()
  const { showHeader = false, showFooter = false } = props.route?.params || {}
  const [isLoading, setIsLoading] = useState(false)
  const { referrerHiFAQs = [], referrerFAQs = [], info = {} } = store.AppStaticConfigStore?.rafConfig || {}
  const isAppLanguageEnglish = store.AppStateStore?.isAppLanguageEnglish
  const faqs = isAppLanguageEnglish ? referrerFAQs : referrerHiFAQs
  const {
    totalRewardLimit,
    rewardBanner,
    rewardSlabs,
    fetchWeeklyRewardSlab,
    updateFocusedRAFTab
  } = store?.ReferralStore || {}

  const rewardText = `${rewardBanner?.value}% `
  const friendsRewardText = `upto ${translate('common.rupee')}${convertNumberToCommasKLC(totalRewardLimit, true, true, true, false, true)}`
  const friendsRewardHiText = `${translate('common.rupee')}${convertLocaleKLC(convertNumberToCommasKLC(totalRewardLimit, true, true, true, false, true))}${translate('referAndEarn.tak')}`

  const fetchWeeklyRewardSlabData = async () => {
    try {
      setIsLoading(true)
      await fetchWeeklyRewardSlab()
      setIsLoading(false)
    } catch (e) {
      setIsLoading(false)
      console.log('[RAF]', 'error in fetching slab data for RAF', JSON.stringify(e))
    }
  }

  useEffect(() => {
    fetchWeeklyRewardSlabData()
  }, [])

  useFocusEffect(
    React.useCallback(() => {
      updateFocusedRAFTab(FOCUSED_TAB_LABEL.RAF_WITHOUT_REFERRAL)
      return () => {
        updateFocusedRAFTab('')
      }
    }, [])
  )

  if (isLoading) {
    return (
      <CustomView style={styles.Container}>
        {!!showHeader && <ScreenHeader title={translate('referAndEarn.refer&Earn')} rightComponent={<RAFLangToggle />} />}
        <LoadProgress/>
      </CustomView>
    )
  }
  const title = translate(isAppLanguageEnglish ? 'referAndEarn.rafWithoutReferralTitle' : 'referAndEarn.rafWithoutReferralTitleHi' )
  const earnUptoText = translate(isAppLanguageEnglish ? 'referAndEarn.earnUpto' : 'referAndEarn.earnUptoHi' )
  const whenFriendsPlayText = translate(isAppLanguageEnglish ? 'referAndEarn.whenFriendsPlay' : 'referAndEarn.whenFriendsPlayHi' )
  const bannerRewardsText = translate(isAppLanguageEnglish ? 'referAndEarn.rewards' : 'referAndEarn.rewardsHi' )
  const rewardCriteriaText = translate(isAppLanguageEnglish ? 'referAndEarn.rewardCriteria' : 'referAndEarn.rewardCriteriaHi')
  const moreFriendsText = translate(isAppLanguageEnglish ? 'referAndEarn.moreFriendMoreReward' : 'referAndEarn.moreFriendMoreRewardHi' )
  const faqTitle = translate(isAppLanguageEnglish ? 'referAndEarn.faq' : 'referAndEarn.faqHi')

  return (
    <CustomView style={styles.Container}>
      {!!showHeader && <ScreenHeader title={translate('referAndEarn.refer&Earn')} rightComponent={<RAFLangToggle />} />}
      <CustomScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        style={styles.ScrollContainer}
        contentContainerStyle={styles.ScrollContentContainer}
      >
        <VideoBanner />
        <CustomView style={styles.ScreenTitleContainer}>
          <CustomText style={styles.ScreenTitle}>
            {`${title} `}
            <TooltipWithBottomsheet
              header={store.AppStateStore.isAppLanguageEnglish ? info?.noReferralsTitle?.title : info?.noReferralsHiTitle?.title}
              message={
                store.AppStateStore.isAppLanguageEnglish ? info?.noReferralsTitle?.description : info?.noReferralsHiTitle?.description
              }
              imageSource={getImage('image_raf_info_banner')}
              iconColor={colors.palette.blue04}
            />
          </CustomText>
        </CustomView>

        <CustomShadowedView style={styles.RewardBanner}>
          <CustomView style={styles.RewardTextContainer}>
            <CustomText style={styles.GetUptoText}>{earnUptoText}</CustomText>
            <CustomText style={styles.RewardsAmountText}>
              {rewardText}
              <CustomText style={styles.RewardsBannerText}>{bannerRewardsText}</CustomText>
            </CustomText>
            <CustomText style={styles.FriendsPlayText}>{whenFriendsPlayText}</CustomText>
          </CustomView>
          <CustomImage source={images.image_rewards_banner} style={styles.RewardsAmountImage} />
        </CustomShadowedView>
        <CustomView style={styles.RewardsBannerBottomBar}>
          {isAppLanguageEnglish
            ? <CustomText style={styles.RewardsBannerBottomBarText}>
              {translate('referAndEarn.friendsWillBeRewarded')}
              <CustomText style={styles.RewardsBannerBottomBarAmount}>{friendsRewardText}</CustomText>
            </CustomText>
            : <CustomView style={styles.RewardsHiContainer}>
              <CustomText style={styles.RewardsBannerBottomBarText}>{translate('referAndEarn.friendsWillBeRewardedFirstHi')}</CustomText>
              <CustomText style={styles.RewardsBannerBottomBarAmount}>{friendsRewardHiText}</CustomText>
              <CustomText style={styles.RewardsBannerBottomBarText}>{translate('referAndEarn.friendsWillBeRewardedSecondHi')}</CustomText>
            </CustomView>
          }
        </CustomView>
        <CustomView testID={RAF_PLOTLINE_TEST_ID.REWARD_SLAB_NO_REFERRALS} style={styles.SlabsContainer}>
          <CustomView style={styles.SlabsTitleImageContainer}>
            <CustomView style={styles.SlabsTitleContainer}>
              <CustomText style={styles.SlabsTitle}>
                {`${rewardCriteriaText} `}
                <TooltipWithBottomsheet
                  header={store.AppStateStore.isAppLanguageEnglish ? info.noReferralsRewardSlab.title : info.noReferralsRewardSlabHi.title}
                  message={
                    store.AppStateStore.isAppLanguageEnglish
                      ? info.noReferralsRewardSlab.description
                      : info.noReferralsRewardSlabHi.description
                  }
                  imageSource={getImage('image_raf_info_banner')}
                  iconColor={colors.palette.blue04}
                  iconSize={15}
                />
              </CustomText>
              <CustomText style={styles.SlabsSubTitle}>{moreFriendsText}</CustomText>
            </CustomView>
            <CustomImage source={images.image_fr_band} style={styles.SlabsTitleBanner} />
          </CustomView>
          {rewardSlabs?.map((item, ix) => (
            <RewardSlabCard
              key={`${ix} ${item?.slabIndex}`}
              index={ix}
              upperLimit={item?.upperLimit}
              lowerLimit={item?.lowerLimit}
              reward={item?.rakebackPercent}
            />
          ))}
        </CustomView>
        <CustomView testID={RAF_PLOTLINE_TEST_ID.FAQ_CONTAINER_NO_REFERRAL}>
          <CustomText testID={RAF_PLOTLINE_TEST_ID.FAQ_NO_REFERRAL} style={styles.FAQTitle}>{faqTitle}</CustomText>
          <RAFScreenFaq faqConfig={faqs} faqEventName={TRACK_EVENTS.RAF_FAQ_CLICKED} screenName={RAF_TAB_NAMES.NO_REFERRALS} />
        </CustomView>
      </CustomScrollView>
      {
        !!showFooter && <ShareButtonsFooter showHindiText={!store.AppStateStore?.isAppLanguageEnglish} style={styles.NoBottomPaddingFooter}/>
      }
    </CustomView>
  )
})

interface RAFWithoutReferralProps {
  route?: {
    params?: {
      showHeader?: boolean
      showFooter?: boolean
    }
  }
}