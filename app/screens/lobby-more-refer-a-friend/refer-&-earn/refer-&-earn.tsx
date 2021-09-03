import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomGradient, CustomImage, CustomTouchableButton } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import InviteMoreIcon from './assets/refer-&-earn.styles.svg'
import FriendsInvitedIcon from './assets/friends-invited.svg'
import EarnMoreIcon from './assets/earn-more.svg'
import PrivateTableIcon from './assets/private-tables.svg'

import { styles } from './refer-&-earn.styles'
import { colors, Icon } from '@theme'

export interface ReferAndEarnProps {
  openEarnMoreModal: () => void
  tabChange: (tabName) => void
  onShare: () => void
  setActiveTab: (tab) => void
  onPressRCBIcon: () => void
  onPressCommissionIcon: () => void
  onPressRakeBackIcon: () => void
}

enum BONUS_EARNED_ACTIVITY {
  'registration' = "PAN Verification",
  'rakeback' = 'Rakeback'
}

export const ReferAndEarn: React.FunctionComponent<ReferAndEarnProps> = observer(props => {
  const store = useStores()
  const { openEarnMoreModal, tabChange, onShare, setActiveTab, onPressCommissionIcon, onPressRCBIcon, onPressRakeBackIcon } = props
  const navigation = useNavigation()

  const { referralCode, hideHowItWorksSection, showHowItWorksSection } = store.ReferralStore
  const handleNavigation = screen => {
    navigation.navigate(screen)
  }

  return (
    <>
      <View style={styles.Container}>
        {/* How It Works */}
        {showHowItWorksSection && (
          <View style={styles.HowItWorksContainer}>
            <Text style={styles.HowItWorksHeading}>How does it work?</Text>
            <Text style={styles.HowItWorksSubHeading}>
              Invite friends and <Text style={styles.EarnMoreText}>earn upto 20 LAC</Text> with their every move
            </Text>
            <View style={styles.HowItWorksBonusBlock} >
              <CustomImage source={images['image_refer_hiw_signup']} style={styles.HowItWorksBonusImage} resizeMode={'cover'} />
              <View>
                <Text style={styles.HowItWorksText}>Sign up Bonus</Text>
                <Text style={styles.HowItWorksSubText} numberOfLines={2}>
                    Earn 100 when your friends join PokerBaazi*
                </Text>
                <Text style={styles.HintText}>*on Pan Verification</Text>
              </View>
            </View>
            <View style={styles.HowItWorksBonusBlock} >
              <CustomImage source={images['image_refer_hiw_performance']} style={styles.HowItWorksBonusImage} resizeMode={'cover'}/>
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
                <InviteMoreIcon style={styles.BannerImage} />
                <View>
                  <Text style={[styles.MoreFriendsText, styles.MB6]}>The More</Text>
                  <Text style={styles.MoreFriendsText}>The Merrier</Text>
                  <View style={[styles.JourneySectionBlock, styles.Row]}>
                    <CustomImage source={images['image_bonus_earned']} style={styles.BonusImage} />
                    <Text style={styles.equals}>=</Text>
                    <View>
                      <Text style={styles.JourneySectionText}>Bonus Earned</Text>
                      <View style={styles.Row}>
                        <CustomImage source={images['image_money']} style={styles.MoneyImage} />
                        <Text style={styles.JourneySectionAmount}>
                          {convertNumberToCommasKLC(referralCode.bonusEarned)}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </CardView>

            <View style={[styles.Row, { justifyContent: 'space-between' }]}>
              <CustomTouchableButton
                viewStyle={[styles.WithdrawNowButton, styles.Button]}
                onPress={() => handleNavigation('CashierWithdrawFunds')}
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
                <>
                  <View key={item.activityKey} style={styles.BonusEarnedBlock}>
                    <View style={styles.Row}>
                      <Text style={styles.BonusEarnedText}>{BONUS_EARNED_ACTIVITY[item.activityKey]}</Text>
                      {item.activityDesc === 'Rakeback' && (
                        <Icon
                          name="info-icon-big"
                          color={colors.palette.gray8C}
                          size={8}
                          style={{ marginLeft: 2 }}
                          onPress={onPressRakeBackIcon}
                        />
                      )}
                    </View>
                    <View style={styles.Row}>
                      <CustomImage source={images['image_money']} style={styles.MoneyImage} />
                      <Text style={styles.JourneySectionAmount}>{convertNumberToCommasKLC(item.bonusEarned)}</Text>
                    </View>
                    <TouchableOpacity onPress={item.coinType === 'RCB' ? onPressRCBIcon : onPressCommissionIcon}>
                      <Text

                        style={styles.BonusEarnedLink}
                      >
                        {item.coinType}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {index < referralCode.bonusBreakup?.length - 1 && <Text style={styles.JourneySectionAmount}>+</Text>}
                </>
              ))}
            </CardView>

            {/*  Invite More Section */}
            <CardView>
              <View style={styles.InviteBanner}>
                <FriendsInvitedIcon style={styles.BannerImage} />
                <View>
                  <Text style={[styles.MoreFriendsText, styles.MB6]}>Invite More</Text>
                  <Text style={styles.MoreFriendsText}>To Earn More</Text>
                  <View style={[styles.JourneySectionBlock, styles.Row]}>
                    <CustomImage source={images['image_refer_target']} style={styles.BonusImage} />
                    <Text style={styles.equals}>=</Text>
                    <View>
                      <Text style={styles.JourneySectionText}>Friends Invited</Text>
                      <View style={styles.Row}>
                        <CustomImage source={images['image_money']} style={styles.MoneyImage} />
                        <Text style={styles.JourneySectionAmount}>{referralCode.friendsInvited}</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </CardView>
          </>
        ) : (
          <>
            {/* No Friends Invited Card */}
            <CardView>
              <View style={styles.InviteBanner}>
                <EarnMoreIcon style={styles.BannerImage} />
                <View>
                  <Text style={[styles.MoreFriendsText, styles.MB6]}>No Friends</Text>
                  <Text style={[styles.MoreFriendsText, styles.MB6]}>Invited Yet</Text>
                  <Text style={[styles.NoFriendsInvitedText, styles.MT6]}>Invite friends</Text>
                  <Text style={styles.NoFriendsInvitedText}>and start earning</Text>
                </View>
              </View>
            </CardView>
          </>
        )}

        <CustomTouchableButton viewStyle={[styles.NudgeButton, styles.Button]} onPress={onShare}>
          <Text style={styles.ButtonText}>Invite Now</Text>
        </CustomTouchableButton>

        {/* Private Table Card */}
        <CustomGradient
          colors={['#041B67', '#3777A7']}
          useAngle={true}
          angle={360}
          angleCenter={{ x: 0, y: 0 }}
          style={styles.FriendsEarningBanner}
        >
          <PrivateTableIcon style={[styles.InviteBannerImage, { top: 0 }]} />
          <View>
            <Text style={[styles.InviteFriendBannerText, styles.MB6]}>Invite Your Friends</Text>
            <Text style={styles.InviteFriendBannerText}>To Private Tables</Text>
          </View>
          <TouchableOpacity style={styles.ViewAllBannerButton} onPress={() => handleNavigation('HomePrivateGames')}>
            <Text style={styles.ViewAllButtonText}>Invite Now</Text>
            <CustomImage source={images['images_arrow_right']} width={22} height={15} />
          </TouchableOpacity>
        </CustomGradient>

        {/* Friends Earnings Card */}
        {referralCode.friendsInvited > 0 && <CustomGradient
          colors={['#041B67', '#3777A7']}
          useAngle={true}
          angle={360}
          angleCenter={{ x: 0, y: 0 }}
          style={styles.FriendsEarningBanner}
        >
          <CustomImage source={images['image_refer_friends-earnings']} style={[styles.InviteBannerImage, { top: 0 }]} />
          <View>
            <Text style={[styles.InviteFriendBannerText, styles.MB6]}>Check Your Friends</Text>
            <Text style={styles.InviteFriendBannerText}>Earning</Text>
          </View>
          <TouchableOpacity style={styles.ViewAllBannerButton} onPress={() => tabChange('Friends')}>
            <Text style={styles.ViewAllButtonText}>View All</Text>
            <CustomImage source={images['images_arrow_right']} width={22} height={15} />
          </TouchableOpacity>
        </CustomGradient>}

        {/* My Coins Card */}
        <CustomGradient
          colors={['#041B67', '#3777A7']}
          useAngle={true}
          angle={360}
          angleCenter={{ x: 0, y: 0 }}
          style={styles.FriendsEarningBanner}
        >
          <CustomImage source={images['image_refer_my_coins']} style={[styles.InviteBannerImage, { top: 0 }]} />
          <View>
            <Text style={[styles.InviteFriendBannerText, styles.MB6]}>My Coins</Text>
            <Text style={styles.InviteFriendBannerText}>Earning</Text>
          </View>
          <TouchableOpacity style={styles.ViewAllBannerButton} onPress={() => handleNavigation('CashierCoinEnquiry')}>
            <Text style={styles.ViewAllButtonText}>Check Now</Text>
            <CustomImage source={images['images_arrow_right']} width={22} height={15} />
          </TouchableOpacity>
        </CustomGradient>
      </View>
    </>
  )
})
