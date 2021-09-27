import React, { Fragment, useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomImageBackground, CustomTouchableButton, LoadProgress } from '@components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { useStores } from '@models'

import { styles } from './refer-&-earn.styles'
import { colors, Icon } from '@theme'
import MaskGroupIcon from "./assets/mask-group.svg"

export interface ReferAndEarnProps {
  openEarnMoreModal: () => void
  tabChange: (tabName) => void
  onShare: (trackEvents:boolean) => void
  setActiveTab: (tab) => void
  onPressRCBIcon: () => void
  onPressCommissionIcon: () => void
  onPressGameplayBonusIcon: () => void
  activeTab: string
  isRefreshing: boolean
  setRefreshing: (value) => void
  isRAFLoader: boolean
}

enum BONUS_EARNED_ACTIVITY {
  'registration' = "Signup Bonus",
  'rakeback' = 'Gameplay Bonus'
}

const TOTAL_WIDTH = Device.windowWidth - 32

export const ReferAndEarn: React.FunctionComponent<ReferAndEarnProps> = observer(props => {
  const store = useStores()
  const [isLoading, setIsLoading] = useState(false)
  const { openEarnMoreModal, tabChange, onShare, setActiveTab, onPressCommissionIcon, onPressRCBIcon, onPressGameplayBonusIcon } = props
  const { fetchReferralCode } = store.ReferralStore
  const navigation = useNavigation()
  const { activeTab, setRefreshing, isRefreshing, isRAFLoader } = props

  useEffect(() => {
    if (activeTab === 'ReferAndEarn' && isRAFLoader) {
      (async () => {
        setIsLoading(true)
        await fetchReferralCode('ReferAndEarn')
        setIsLoading(false)
      })()
    }
  }, [activeTab, isRAFLoader])

  useEffect(() => {
    if (isRefreshing) {
      (async () => {
        await fetchReferralCode('ReferAndEarn')
        setRefreshing(false)
      })()
    }
  }, [isRefreshing])

  const { referralCode, hideHowItWorksSection, showHowItWorksSection } = store.ReferralStore
  const handleNavigation = screen => {
    navigation.navigate(screen)
  }

  if (isLoading && !isRefreshing) {
    return (
      <View style={styles.LoaderContainer}>
        <LoadProgress />
      </View>
    )
  }

  const getBannerHeight = (ratio) => {
    return TOTAL_WIDTH / ratio
  }

  return (
    <>
      <View style={styles.Container}>
        {/* How It Works */}
        {showHowItWorksSection && (
          <View style={styles.HowItWorksContainer}>
            <Text style={styles.HowItWorksHeading}>How does it work?</Text>
            <Text style={styles.HowItWorksSubHeading}>
              Invite friends and <Text style={styles.EarnMoreText}>earn upto 1 LAC</Text> with their every move
            </Text>
            <View style={styles.HowItWorksBonusBlock}>
              <CustomImage
                source={images['image_refer_hiw_signup']}
                style={styles.HowItWorksBonusImage}
                resizeMode={'cover'}
              />
              <View>
                <Text style={styles.HowItWorksText}>Sign up Bonus</Text>
                <Text style={styles.HowItWorksSubText} numberOfLines={2}>
                  Earn 100 when your friends join PokerBaazi*
                </Text>
                <Text style={styles.HintText}>*on Aadhaar Verification</Text>
              </View>
            </View>
            <View style={styles.HowItWorksBonusBlock}>
              <CustomImage
                source={images['image_refer_hiw_performance']}
                style={styles.HowItWorksBonusImage}
                resizeMode={'cover'}
              />
              <View>
                <Text style={styles.HowItWorksText}>Performance Bonus</Text>
                <Text style={[styles.HowItWorksSubText, styles.FixedWidthText]} numberOfLines={2}>
                  Continue earning upto <Text style={styles.EarnMoreText}>1 LAC per friend</Text> while they play
                </Text>
              </View>
            </View>
            <View style={styles.HowItWorksFooter}>
              <TouchableOpacity style={styles.HowItWorksButton} onPress={hideHowItWorksSection}>
                <Text style={styles.HowItWorksButtonText}>Got it</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.HowItWorksButton}
                onPress={() => {
                  setActiveTab('HowItWorks')
                  hideHowItWorksSection()
                }}
              >
                <Text style={styles.HowItWorksButtonText}>Tell Me More</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {referralCode.friendsInvited > 0 ? (
          <>
            <CardView>
              <View style={styles.MoreFriendsBanner}>
                <CustomImage source={images['image_more_merrier']} style={styles.BannerImage} />
                <View>
                  <Text style={styles.MoreFriendsText}>The More, The Merrier</Text>
                  <Text style={[styles.BannerSubHeading, styles.MT6]}>Instantly Withdrawable Earnings</Text>
                  <View style={[styles.JourneySectionBlock, styles.Row]}>
                    <CustomImage
                      source={images['image_money']}
                      style={[styles.MoneyImage, Device.isAndroid && styles.MT2]}
                    />
                    <Text style={styles.JourneySectionAmount}>
                      {convertNumberToCommasKLC(referralCode.bonusEarned)}
                    </Text>
                  </View>
                  <Text style={styles.JourneySectionText}>Bonus Earned</Text>
                </View>
              </View>
            </CardView>

            <View style={[styles.Row, { justifyContent: 'space-between' }]}>
              <CustomTouchableButton
                viewStyle={[styles.WithdrawNowButton, styles.Button]}
                onPress={() => handleNavigation('CashierCommission')}
              >
                <Text style={styles.ButtonText}>Withdraw Now</Text>
              </CustomTouchableButton>
              <CustomTouchableButton viewStyle={[styles.NudgeButton, styles.Button]} onPress={openEarnMoreModal}>
                <Text style={styles.ButtonText}>Earn More</Text>
              </CustomTouchableButton>
            </View>

            {/*  Bonus Earned Section */}
            <Text style={styles.BonusEarnedHeaderText}>Breakup of Bonus Earned</Text>
            <CardView style={styles.BonusEarnedSection}>
              <View style={styles.BonusEarnedBlock}>
                <Text style={styles.BonusEarnedText}>Bonus Earned</Text>
                <View style={styles.Row}>
                  <CustomImage source={images['image_money']} style={styles.MoneyImage} />
                  <Text style={styles.JourneySectionAmount}>{convertNumberToCommasKLC(referralCode.bonusEarned)}</Text>
                </View>
                <Text />
              </View>
              <Text style={styles.JourneySectionAmount}>=</Text>
              {referralCode.bonusBreakup?.map((item, index) => (
                <Fragment key={item.activityKey}>
                  <View style={styles.BonusEarnedBlock}>
                    <View style={styles.Row}>
                      <Text style={styles.BonusEarnedText}>{BONUS_EARNED_ACTIVITY[item.activityKey]}</Text>
                      {item.activityDesc === 'Rakeback' && (
                        <Icon
                          name="info-icon-big"
                          color={colors.palette.gray8C}
                          size={8}
                          style={{ marginLeft: 2 }}
                          onPress={onPressGameplayBonusIcon}
                        />
                      )}
                    </View>
                    <View style={styles.Row}>
                      <CustomImage source={images['image_money']} style={styles.MoneyImage} />
                      <Text style={styles.JourneySectionAmount}>{convertNumberToCommasKLC(item.bonusEarned)}</Text>
                    </View>
                    <TouchableOpacity onPress={item.coinType === 'RCB' ? onPressRCBIcon : onPressCommissionIcon}>
                      <Text style={styles.BonusEarnedLink}>{item.coinType}</Text>
                    </TouchableOpacity>
                  </View>
                  {index < referralCode.bonusBreakup?.length - 1 && <Text style={styles.JourneySectionAmount}>+</Text>}
                </Fragment>
              ))}
            </CardView>

            {/*  Invite More Section */}
            <CardView>
              <View style={styles.InviteBanner}>
                <CustomImage
                  source={images['image_refer_target']}
                  resizeMode="cover"
                  style={styles.InviteBannerImage}
                />
                <View>
                  <Text style={styles.MoreFriendsText}>Unlimited Earnings</Text>
                  <Text style={[styles.InviteFriendsSubText, styles.MT6]}>Invite more, unlock more!</Text>

                  <View style={[styles.JourneySectionBlock, styles.Row]}>
                    <MaskGroupIcon width={'18'} height={'18'} style={Device.isAndroid ? styles.MT2 : {}} />
                    <Text style={styles.JourneySectionAmount}>{referralCode.friendsInvited}</Text>
                  </View>
                  <Text style={styles.JourneySectionText}>Friends Invited</Text>
                </View>
              </View>
            </CardView>
          </>
        ) : (
          <>
            {/* No Friends Invited Card */}
            <CardView style={[styles.NoFriendsInvitedBanner, { height: getBannerHeight(2.1413) }]}>
              <CustomImage source={images['image_earn_more']} style={styles.EarnMoreBanner} />
            </CardView>
          </>
        )}

        <CustomTouchableButton viewStyle={[styles.NudgeButton, styles.Button]} onPress={() => onShare(true)}>
          <Text style={styles.ButtonText}>Invite Now</Text>
        </CustomTouchableButton>

        {/* Private Table Card */}
        <CustomImageBackground
          source={images['image_byot']}
          style={[styles.FriendsEarningBanner, { height: getBannerHeight(2.253) }]}
        >
          <TouchableOpacity style={styles.ViewAllBannerButton} onPress={() => handleNavigation('HomePrivateGames')}>
            <Text style={styles.ViewAllButtonText}>Start a Private Table</Text>
            <CustomImage source={images['images_arrow_right']} width={22} height={15} />
          </TouchableOpacity>
        </CustomImageBackground>

        {/* Friends Earnings Card */}
        {referralCode.friendsInvited > 0 && (
          <CustomImageBackground
            source={images['image_check_earnings']}
            style={[styles.FriendsEarningBanner, { height: getBannerHeight(2.253) }]}
          >
            <TouchableOpacity style={styles.ViewAllBannerButton} onPress={() => tabChange('Friends')}>
              <Text style={styles.ViewAllButtonText}>View Now</Text>
              <CustomImage source={images['images_arrow_right']} width={22} height={15} />
            </TouchableOpacity>
          </CustomImageBackground>
        )}

        {/* My Coins Card */}
        <CustomImageBackground
          source={images['image_withdrawable_earnings']}
          style={[styles.FriendsEarningBanner, { height: getBannerHeight(2.253) }]}
        >
          <TouchableOpacity style={styles.ViewAllBannerButton} onPress={() => handleNavigation('CashierCommission')}>
            <Text style={styles.ViewAllButtonText}>Check Now</Text>
            <CustomImage source={images['images_arrow_right']} width={22} height={15} />
          </TouchableOpacity>
        </CustomImageBackground>
      </View>
    </>
  )
})
