import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View, ScrollView, RefreshControl } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomImageBackground, CustomShimmerPlaceholder, CustomText, CustomTouchableButton, CustomTouchableOpacity, } from '@components'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'

import HowItWorks from './components/how-it-works/how-it-works'
import BonusEarnedBanner from './components/bonus-earned-banner/bonus-earned-banner'
import FriendsInvitedBanner from './components/friends-invited/friends-invited-banner'
import { ReferralTopNavigator } from '../../../navigation/lobby-more-refer-a-friend-navigator'
import InviteBanner from '../invite-banner/invite-banner'
import EarnMoreModal from '../components/earn-more-modal/earn-more-modal'
import NotEligibleForInvite from '../components/not-eligible-for-invite/not-eligible-for-invite'
import { onShare } from '../components/share/share'
import { WinnersTestimonials } from './components/winner-testimonials-carousel/winner-testimonials-carousel'

import { ReferAndEarnProps } from './refer-&-earn.props'
import { makeStyles } from './refer-&-earn.styles'

const ReferAndEarn: React.FunctionComponent<ReferAndEarnProps> = observer((props) => {

  const { activeTab, tabChange, setActiveTab, onPressBonusInfoIcon } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const { referralCode } = store.ReferralStore
  const { rafTestimonial = [] } = store.AppConfigStore

  const [isLoading, setIsLoading] = useState(true)
  const [pageRefresh, setPageRefresh] = useState(false)

  const modalEarnMoreRef = useRef(null)
  const timerRef = useRef(null)

  const openEarnMoreModal = () => modalEarnMoreRef.current?.show()
  const hideEarnMoreModal = () => modalEarnMoreRef.current?.hide()

  useFocusEffect(
    useCallback(() => {
      if (activeTab === 'ReferAndEarn') {
        timerRef.current = setTimeout(() => {
          trackEventCleverTap(TRACK_EVENTS.RAF_MORE_OPTIONS, store.AuthStore)
        }, 10000)
      }
      return () => {
        timerRef.current && clearTimeout(timerRef.current)
      }
    }, [activeTab]),
  )

  useEffect(() => {
    if (activeTab === 'ReferAndEarn') {
      (async () => {
        setIsLoading(true)
        await store.ReferralStore.fetchReferralCode()
        setIsLoading(false)
      })()
    }
  }, [activeTab])

  useEffect(() => {
    if (pageRefresh) {
      (async () => {
        await store.ReferralStore.fetchReferralCode()
        setPageRefresh(false)
      })()
    }
  }, [pageRefresh])

  const onRefresh = useCallback(() => {
    setPageRefresh(true)
  }, [])

  const handleNavigation = (screen) => {
    navigation.navigate(screen)
  }

  const handleTabChange = (tabName) => {
    hideEarnMoreModal()
    tabChange(tabName)
  }

  const NoFriendsInvitedCard = () => {
    return (
      <CardView style={styles.NoFriendsInvitedBanner}>
        <CustomImage source={images['image_earn_more']} style={styles.EarnMoreBanner} />
      </CardView>
    )
  }

  const InviteNowButton = () => {
    return (
      <CustomTouchableButton viewStyle={styles.NudgeButton} onPress={() => onShare(store, true, translate('inviteAndEarn.referAndEarn.inviteNow'), "Refer & Earn")}>
        <CustomText style={styles.ButtonText}>{translate('inviteAndEarn.referAndEarn.inviteNow')}</CustomText>
      </CustomTouchableButton>
    )
  }

  const BottomBanner = ({ image, buttonText, onPress }) => {
    return (
      <CustomImageBackground source={images[image]} style={styles.FriendsEarningBanner}>
        <CustomTouchableOpacity style={styles.ViewAllBannerButton} onPress={onPress}>
          <CustomText style={styles.ViewAllButtonText}>{buttonText}</CustomText>
          <CustomImage source={images['images_arrow_right']} width={22} height={15} />
        </CustomTouchableOpacity>
      </CustomImageBackground>
    )
  }

  const WithdrawAndEarnMoreButton = () => {
    return (
      <View style={styles.Row}>
        <CustomTouchableButton
          viewStyle={styles.WithdrawNowButton}
          onPress={() => handleNavigation('CashierWithdrawFunds')}
        >
          <CustomText style={styles.ButtonText}>{translate('inviteAndEarn.referAndEarn.withdrawNow')}</CustomText>
        </CustomTouchableButton>
        <CustomTouchableButton viewStyle={styles.NudgeButton} onPress={openEarnMoreModal}>
          <CustomText style={styles.ButtonText}>{translate('inviteAndEarn.referAndEarn.earnMore')}</CustomText>
        </CustomTouchableButton>
      </View>
    )
  }

  const SchimmerLoader = () => {
    return <>
      <View style={styles.SchimmerLoaderView}>
        <CustomShimmerPlaceholder style={[styles.SchimmerCommon, styles.SchimmerInvite, styles.SchimmerHeader]} />
        <CustomShimmerPlaceholder style={[styles.SchimmerCommon, styles.SchimmerInvite, styles.SchimmerHeader]} />
      </View>
      <View style={styles.SchimmerInviteButton}>
        <CustomShimmerPlaceholder style={[styles.SchimmerCommon, styles.SchimmerInvite]} />
      </View>
      <View style={styles.SchimmerLoaderView}>
        <CustomShimmerPlaceholder style={[styles.SchimmerCommon, styles.SchimmerInvite]} />
        <CustomShimmerPlaceholder style={[styles.SchimmerCommon, styles.SchimmerInvite]} />
      </View>
      <CustomShimmerPlaceholder style={styles.SchimmerTabs} />
      <CustomShimmerPlaceholder style={[styles.SchimmerCommon, styles.SchimmerFooter]} />
      <CustomShimmerPlaceholder style={[styles.SchimmerCommon, styles.SchimmerFooter, styles.SchimmerSecondaryFooter]} />
      <View style={styles.SchimmerButtonsView}>
        <CustomShimmerPlaceholder style={[styles.SchimmerCommon, styles.SchimmerButtons]} />
        <CustomShimmerPlaceholder style={[styles.SchimmerCommon, styles.SchimmerButtons]} />
      </View>
    </>
  }

  if (!referralCode?.referralCode && isLoading) {
    return <SchimmerLoader />
  }

  if (referralCode.rafStatus !== 'active' && !isLoading) {
    return <NotEligibleForInvite />
  }

  return (
    <>
      <EarnMoreModal ref={modalEarnMoreRef} hideEarnMoreModal={hideEarnMoreModal} onTabChange={handleTabChange} />
      <ScrollView stickyHeaderIndices={[1]} refreshControl={<RefreshControl refreshing={pageRefresh} onRefresh={onRefresh} />}>
        <InviteBanner />
        <View>
          <ReferralTopNavigator {...props} setActiveTab={(tab) => setActiveTab(tab)} activeTab={activeTab} />
        </View>
        {isLoading && !pageRefresh ? (
          <SchimmerLoader />
        ) : (
          <View style={styles.Container}>
            {/* How It Works */}
            <HowItWorks setActiveTab={setActiveTab} />
            {referralCode.friendsInvited ? (
              <>
                <BonusEarnedBanner onPressBonusInfoIcon={onPressBonusInfoIcon}/>
                <WithdrawAndEarnMoreButton/>
                {/*  Invite More Section */}
                <FriendsInvitedBanner />
              </>
            ) : (
              <NoFriendsInvitedCard/>
            )}
            <InviteNowButton/>
            <WinnersTestimonials testimonials={rafTestimonial} />
            {/* Private Table Card */}
            <BottomBanner image={'image_byot'} buttonText={'Start a Private Table'} onPress={() => handleNavigation('HomePrivateGames')}/>
            {/* Friends Earnings Card */}
            {!!referralCode.friendsInvited && <BottomBanner image={'image_check_earnings'} buttonText={'View Now'} onPress={() => tabChange('Friends')}/>}
            {/* My Coins Card */}
            <BottomBanner image={'image_withdrawable_earnings'} buttonText={'Check Now'} onPress={() => tabChange('Transactions')}/>
          </View>
        )}
      </ScrollView>
    </>
  )
})

export default ReferAndEarn
