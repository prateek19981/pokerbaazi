import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Text, TouchableOpacity, View, ScrollView, RefreshControl } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomImageBackground, CustomTouchableButton, LoadProgress } from '@components'
import { images, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import { styles } from './refer-&-earn.styles'
import { ReferAndEarnProps } from './refer-&-earn.props'
import HowItWorks from './components/how-it-works/how-it-works'
import BonusEarnedBanner from './components/bonus-earned-banner/bonus-earned-banner'
import FriendsInvitedBanner from './components/friends-invited/friends-invited-banner'
import BonusBreakup from './components/bonus-breakup/bonus-breakup'
import { translate } from '@translate'
import { ReferralTopNavigator } from '../../../navigation/lobby-more-refer-a-friend-navigator'
import InviteBanner from '../invite-banner/invite-banner'
import EarnMoreModal from '../components/earn-more-modal/earn-more-modal'
import NotEligibleForInvite from '../components/not-eligible-for-invite/not-eligible-for-invite'
import { onShare } from '../components/share/share'

const ReferAndEarn: React.FunctionComponent<ReferAndEarnProps> = observer((props) => {
  const store = useStores()
  const [isLoading, setIsLoading] = useState(true)
  const [pageRefresh, setPageRefresh] = useState(false)
  const modalEarnMoreRef = useRef(null)
  const { tabChange, setActiveTab, onPressCommissionIcon, onPressRCBIcon, onPressGameplayBonusIcon } = props
  const navigation = useNavigation()
  const { activeTab } = props
  const { referralCode, showHowItWorksSection } = store.ReferralStore
  const timerRef = useRef(null)

  const openEarnMoreModal = () => modalEarnMoreRef.current && modalEarnMoreRef.current.show()
  const hideEarnMoreModal = () => modalEarnMoreRef.current.hide()

  useFocusEffect(
    useCallback(() => {
      if (activeTab === 'ReferAndEarn') {
        timerRef.current = setTimeout(() => {
          trackEventCleverTap(
            translate('trackingEventNames.rafMoreOptions'),
            store.AuthStore.userNickname,
            store.AuthStore.userId,
          )
        }, 10000)
      }
      return () => {
        timerRef.current && clearTimeout(timerRef.current)
      }
    }, [activeTab]),
  )

  useEffect(() => {
    if (activeTab === 'ReferAndEarn') {
      ;(async () => {
        setIsLoading(true)
        await store.ReferralStore.fetchReferralCode('ReferAndEarn')
        setIsLoading(false)
      })()
    }
  }, [activeTab])

  useEffect(() => {
    if (pageRefresh) {
      ;(async () => {
        await store.ReferralStore.fetchReferralCode('ReferAndEarn')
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
    console.log(modalEarnMoreRef)
    hideEarnMoreModal()
    tabChange(tabName)
  }

  const renderNoFriendsInvitedCard = () => {
    return (
      <CardView style={styles.NoFriendsInvitedBanner}>
        <CustomImage source={images['image_earn_more']} style={styles.EarnMoreBanner} />
      </CardView>
    )
  }

  const renderInviteNowButton = () => {
    return (
      <CustomTouchableButton viewStyle={styles.NudgeButton} onPress={() => onShare(store, true)}>
        <Text style={styles.ButtonText}>{translate('inviteAndEarn.referAndEarn.inviteNow')}</Text>
      </CustomTouchableButton>
    )
  }

  const renderBottomBanner = (image, buttonText, cb) => {
    return (
      <CustomImageBackground source={images[image]} style={styles.FriendsEarningBanner}>
        <TouchableOpacity style={styles.ViewAllBannerButton} onPress={() => cb()}>
          <Text style={styles.ViewAllButtonText}>{buttonText}</Text>
          <CustomImage source={images['images_arrow_right']} width={22} height={15} />
        </TouchableOpacity>
      </CustomImageBackground>
    )
  }

  const renderWithdrawAndEarnMoreButton = () => {
    return (
      <View style={styles.Row}>
        <CustomTouchableButton
          viewStyle={styles.WithdrawNowButton}
          onPress={() => handleNavigation('CashierCommission')}
        >
          <Text style={styles.ButtonText}>{translate('inviteAndEarn.referAndEarn.withdrawNow')}</Text>
        </CustomTouchableButton>
        <CustomTouchableButton viewStyle={styles.NudgeButton} onPress={openEarnMoreModal}>
          <Text style={styles.ButtonText}>{translate('inviteAndEarn.referAndEarn.earnMore')}</Text>
        </CustomTouchableButton>
      </View>
    )
  }

  if (!referralCode?.referralCode && isLoading) {
    return <LoadProgress visible={true} />
  }

  if (referralCode.rafStatus !== 'active' && !isLoading) {
    return <NotEligibleForInvite />
  }

  return (
    <>
      <EarnMoreModal
        ref={modalEarnMoreRef}
        hideEarnMoreModal={hideEarnMoreModal}
        onTabChange={handleTabChange}
      />
      <ScrollView
        stickyHeaderIndices={[1]}
        refreshControl={<RefreshControl refreshing={pageRefresh} onRefresh={onRefresh} />}
      >
        <InviteBanner />
        <View>
          <ReferralTopNavigator {...props} setActiveTab={(tab) => setActiveTab(tab)} activeTab={activeTab} />
        </View>

        {isLoading && !pageRefresh ? (
          <View style={styles.LoaderContainer}>
            <LoadProgress />
          </View>
        ) : (
          <View style={styles.Container}>
            {/* How It Works */}
            {showHowItWorksSection && <HowItWorks setActiveTab={setActiveTab} />}

            {referralCode.friendsInvited > 0 ? (
              <>
                <BonusEarnedBanner />
                {renderWithdrawAndEarnMoreButton()}

                {/*  Bonus Earned Section */}
                <BonusBreakup
                  onPressCommissionIcon={onPressCommissionIcon}
                  onPressGameplayBonusIcon={onPressGameplayBonusIcon}
                  onPressRCBIcon={onPressRCBIcon}
                />

                {/*  Invite More Section */}
                <FriendsInvitedBanner />
              </>
            ) : (
              renderNoFriendsInvitedCard()
            )}

            {renderInviteNowButton()}

            {/* Private Table Card */}
            {renderBottomBanner('image_byot', 'Start a Private Table', () => handleNavigation('HomePrivateGames'))}

            {/* Friends Earnings Card */}
            {referralCode.friendsInvited > 0 &&
              renderBottomBanner('image_check_earnings', 'View Now', () => tabChange('Friends'))}

            {/* My Coins Card */}
            {renderBottomBanner('image_withdrawable_earnings', 'Check Now', () =>
              handleNavigation('CashierCommission'),
            )}
          </View>
        )}
      </ScrollView>
    </>
  )
})

export default ReferAndEarn
