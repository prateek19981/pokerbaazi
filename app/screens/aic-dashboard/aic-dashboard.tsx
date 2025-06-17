import { getImage } from '@assets'
import {
  AicWithdrawCount,
  AICBenefitsInfoModal,
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  GradientText,
  Icon,
  ReanimatedScrollView,
  ScreenHeader,
  LoadProgressV2,
  AICWithdrawCountModal
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { HEADER_HEIGHT } from '@constants'
import { deeplinkNavigate, Device, formatDate, getDifferenceInDays, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useEffect, useRef, useState } from 'react'
import Collapsible from 'react-native-collapsible'
import Reanimated, { useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { makeStyles } from './aic-dashboard.styles'
import { AicInviteModal } from './components/aic-invite-modal/aic-invite-modal'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@services'
import { AICPowerUpCard } from './components/aic-power-up-card'
import { AicBenefitsModalType } from '@constants'
import { observer } from 'mobx-react-lite'
import { FaqSection } from '../aic-screen/components/faq-section'
import LinearGradient from 'react-native-linear-gradient'
import AicIconChangeModal from './components/aic-icon-change-modal/aic-icon-change-modal'
import { DiscountTicketItem } from '../aic-discounted-tickets/components/discount-ticket-item'
import { AicCurrentWeekRakebackSummary } from './components/aic-current-week-summary/aic-current-week-summary'
import { aicConfig } from '../../models/app-static-config/aic-config'
import { AicIconChangeSuccessModal } from './components/aic-icon-change-success-modal/aic-icon-change-success-modal'

interface AicCardDetailsResponse {
  fullName: string
  membershipExpiryDate: string
  membershipPlanStartDate: string
  earnings: {
    currentWeekRakeback: {
      totalRakeback: number
      rakebackPercentage: number
      rakebackAmount: number
      rakebackPowerupRatio: number
      rakebackPowerupAmount: number
      creditDate: string
    }
    lifetimeBenefits: {
      totalAmount: number
      totalRakebackAmount: number
      rakebackAmount: number
      rakebackPowerupAmount: number
      withdrawFeeSavedAmount: number
      ticketDiscountedAmount: number
    }
  }
  powerUp: {
    totalPowerUpCount: number
    powerUpUsedCount: number
    isPowerActive: boolean
    powerUpEndTime?: string
    rakebackPowerupRatio: number
    powerUpDurationInHours?: number
  }
  freeWithdrawal: {
    totalCount: number
    usedCount: number
  }
  normalFreeWithdrawal: {
    normalTotalCount: number
    normalUsedCount: number
  }
  aicInvite: {
    totalCount: number
    usedCount: number
  }
  monthlyExpiryDate: string
  monthlyRenewDate: string
  discountedTournaments: {
    tournamentName: string
    tournamentStartTimestamp: string
    gtdAmount: number
    firstRankPrizeAmount: number
    totalBuyin: number
    totalDiscountedBuyin: number
    serverUrl: string
    serverId: number
    tourneyId: number
  }[]
}
const AicCardDetailsInitialData = {
  fullName: '',
  membershipExpiryDate: '',
  membershipPlanStartDate: '',
  earnings: {
    currentWeekRakeback: {
      totalRakeback: 0,
      rakebackPercentage: 0,
      rakebackAmount: 0,
      rakebackPowerupRatio: 0,
      rakebackPowerupAmount: 0,
      creditDate: ''
    },
    lifetimeBenefits: {
      totalAmount: 0,
      totalRakebackAmount: 0,
      rakebackAmount: 0,
      rakebackPowerupAmount: 0,
      withdrawFeeSavedAmount: 0,
      ticketDiscountedAmount: 0
    }
  },
  powerUp: {
    totalPowerUpCount: 0,
    powerUpUsedCount: 0,
    isPowerActive: false,
    powerUpEndTime: '',
    rakebackPowerupRatio: 0,
    powerUpDurationInHours: 0
  },
  freeWithdrawal: {
    totalCount: 0,
    usedCount: 0
  },
  normalFreeWithdrawal: {
    normalTotalCount: 0,
    normalUsedCount: 0
  },
  aicInvite: {
    totalCount: 0,
    usedCount: 0
  },
  monthlyExpiryDate: '',
  monthlyRenewDate: '',
  discountedTournaments: []
}

export const AICDashboard: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const navigation = useNavigation()
  const store = useStores()

  const { getAicCardDetails, aicBenefitsModalType, closeAicBenefitsModal, openAicBenefitsModal, postAicPowerUp, showAppIconChangeCard, setShowAppIconChangeCard, checkAppIcon } = store.AICStore

  const {
    aicSections = {}
  } = store.AppStaticConfigStore.aicConfig || aicConfig

  const { enabled: isDynamicIconEnabled, defaultIconImage, aicIconImage, iconName: defaultIconName } = store.AppStaticConfigStore.appIconConfig

  const [dashboardData, setDashboardData] = useState<AicCardDetailsResponse>(AicCardDetailsInitialData)
  const [isInviteVisible, setIsInviteVisible] = useState(false)
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [earningsViewCollapsed, setEarningsViewCollapsed] = useState(false)
  const [isCountModalVisible, setIsCountModalVisible] = useState(false)
  const [showaicIconChangeSuccessModal, setShowaicIconChangeSuccessModal] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isAicIconChangeModalVisible, setAicIconChangeModalVisible] = useState(false)
  const [runPowerUpAnimation, setRunPowerUpAnimation] = useState(false)
  const standardFreeTotalCount = dashboardData?.normalFreeWithdrawal?.normalTotalCount
  const standardFreeAvailableCount = standardFreeTotalCount - dashboardData?.normalFreeWithdrawal?.normalUsedCount
  const totalFreeWithdrawalCount = standardFreeTotalCount + dashboardData?.freeWithdrawal?.totalCount
  const availableFreeWithdrawalCount = totalFreeWithdrawalCount - dashboardData?.normalFreeWithdrawal?.normalUsedCount - dashboardData?.freeWithdrawal?.usedCount

  // const isNextMonthMembershipAvailable = getDateDiffInMilliseconds(dashboardData?.monthlyRenewDate, dashboardData?.membershipExpiryDate) > 0
  const isLessThanMonthPackage = Math.ceil(getDifferenceInDays(dashboardData?.membershipExpiryDate, dashboardData?.membershipPlanStartDate)) < 30

  const scrollY = useSharedValue(0, true)

  const onScrollListener = useAnimatedScrollHandler((nativeEvent) => {
    scrollY.value = nativeEvent.contentOffset.y
  }, [])

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const divider = HEADER_HEIGHT - 40
    return {
      opacity: scrollY.value >= 0 ? scrollY.value / divider : 0
    }
  })

  useEffect(() => {
    if (isInviteVisible) setShowInviteModal(true)
    else setTimeout(() => setShowInviteModal(false), 250)
  }, [isInviteVisible])

  useEffect(() => {
    (async (): Promise<void> => {
      setIsLoading(true)
      const result = await getAicCardDetails()
      result && setDashboardData(result)
      setIsLoading(false)
    })()
    checkAppIcon()
  }, [])

  const { aicInvite = {}, monthlyRenewDate = '' } = dashboardData
  const inviteLeft = Math.max(aicInvite?.totalCount - aicInvite?.usedCount, 0)
  const renderEndDate = (): React.JSX.Element => {
    const renderDateText = (
      <CustomText style={styles.InviteSubText} numberOfLines={1}>
        Invite a Friend to Join the ALL-IN CLUB
      </CustomText>
    )
    const renderNextDateText = (
      <CustomText style={styles.InviteSubText} numberOfLines={1}>
        Share your next invite on
        <CustomText style={styles.InviteSubTextBold} numberOfLines={1}>
          {` ${formatDate(monthlyRenewDate || '', DATE_FORMAT.DD_MMMM_YYYY)}`}
        </CustomText>
      </CustomText>
    )
    const noInviteLeft = (
      <CustomText style={styles.InviteSubText} numberOfLines={1}>
        {'You’ve shared your invite for the month'}
      </CustomText>
    )
    if (inviteLeft) {
      return renderDateText
    } else {
      if (monthlyRenewDate) {
        return renderNextDateText
      } else {
        return noInviteLeft
      }
    }
  }

  const refreshPage = async (): Promise<void> => {
    const result = await getAicCardDetails()
    result && setDashboardData(result)
  }

  const onPressActivate = (): void => {
    openAicBenefitsModal(AicBenefitsModalType.ACTIVATE_POWER_UP)
    trackEventCleverTap(TRACK_EVENTS.AIC_WIDGET_CLICKED, store.AuthStore, {
      source: 'db',
      widget_type: 'power_up',
      aicMember: true
    })
  }

  const onProceedActivate = async (): Promise<void> => {
    const result = await postAicPowerUp()
    if (result) {
      setDashboardData({ ...dashboardData, powerUp: { ...(dashboardData.powerUp || {}), ...result } })
      setRunPowerUpAnimation(true)
    }
    closeAicBenefitsModal()
    trackEventCleverTap(TRACK_EVENTS.AIC_POWER_UP_MODAL_CLICKED, store.AuthStore, {
      cta: 'proceed'
    })
  }

  const VerticleLines = (): React.JSX.Element => (
    <CustomView style={styles.VerticleLines}>
      <CustomView style={styles.FirstLine} />
      <CustomView style={styles.SecondLine} />
      <CustomView style={styles.ThirdLine} />
    </CustomView>
  )

  const HeaderRow = (title): React.JSX.Element => (
    <CustomView style={styles.HeaderRow}>
      <CustomLinearGradient
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        colors={[colors.palette.white00, colors.palette.black15]}
        style={styles.HeaderGradient}
      />
      {VerticleLines()}
      <CustomText style={styles.HeaderText}>{title}</CustomText>
      <CustomView style={styles.RightPart}>{VerticleLines()}</CustomView>
      <CustomLinearGradient
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        colors={[colors.palette.black15, colors.palette.white00]}
        style={styles.HeaderGradient}
      />
    </CustomView>
  )

  const handleTermPress = useRef(() => {
    deeplinkNavigate({
      redirectionType: 'WEBLINK',
      redirectionParams: {
        redirectionUrl: 'https://msite.pokerbaazi.com/allinclub/tnc',
        browserRedirection: 'internal',
        showHeader: '1',
        browserHeaderName: 'Terms & Conditions',
        backgroundColor: colors.palette.black00
      }
    })
    trackEventCleverTap(TRACK_EVENTS.AIC_TNC_CLICKED, store.AuthStore)
  }).current

  const textGradientColor = [colors.palette.goldAE, 'rgba(174, 126, 30, 0.5)']
  const isUserHaveEarnings =
    dashboardData?.earnings?.currentWeekRakeback?.totalRakeback > 0 || dashboardData?.earnings?.lifetimeBenefits?.totalAmount > 0

  return (
    <CustomView style={styles.MainContainer}>
      {isLoading ?
        (<LoadProgressV2 containerStyle={styles.AbsoluteCenter} />
        ) :
        (
          <ReanimatedScrollView
            onScroll={onScrollListener}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
            contentContainerStyle={styles.ScrollView}
          >
            <CustomView style={styles.AICCardContainer}>
              <CustomImage source={getImage('image_aic_card_bg')} style={styles.AICCardBg} />
              <CustomView style={styles.HeaderContainer}>
                <CustomText style={styles.WelcomeText}>{'WELCOME TO'}</CustomText>
                <GradientText style={styles.AllInClubText} gradientColors={textGradientColor} useAngle={true} angle={180}>
                  <CustomText style={styles.BoldText}>{'ALL-IN'}</CustomText>
                  <CustomText>{' CLUB'}</CustomText>
                </GradientText>
              </CustomView>
              <CustomView style={styles.AICCard} testID={'aic-card'}>
                <CustomImage source={getImage('image_aic_card_member')} style={styles.AICCardIcon} resizeMode={'stretch'} />
                <CustomView style={styles.AicLogoContainer}>
                  <CustomImage source={getImage('image_aic_logo')} style={styles.AicLogoIcon} />
                </CustomView>
                <CustomView style={styles.MemberCardDetails}>
                  <CustomView>
                    <CustomText style={styles.MemberCardTitle}>{'Name'}</CustomText>
                    <CustomText style={styles.MemberCardValue}>{dashboardData?.fullName}</CustomText>
                  </CustomView>
                  <CustomView style={styles.Flex1} />
                  <CustomView>
                    <CustomText style={styles.MemberCardExpiryText}>{'Expires on'}</CustomText>
                    <CustomText style={styles.MemberCardValue}>
                      {getFormattedDate(dashboardData?.membershipExpiryDate, DATE_FORMAT.DD_MM_yyyy)}
                    </CustomText>
                  </CustomView>
                </CustomView>
              </CustomView>
            </CustomView>
            {!isUserHaveEarnings
              ? (
                <CustomImageBackground
                  source={getImage('image_aic_card_bottom_star_bg')}
                  style={[styles.NoEarningsCard, styles.NoEarningsContainer]}
                  resizeMode="stretch"
                  testID={'aic-track-your-savings'}
                >
                  <CustomView style={styles.NoEarningsTextContainer}>
                    <CustomText style={styles.NoEarningsTitle}>{'Track Your Savings!'}</CustomText>
                    <CustomText style={styles.NoEarningsText}>
                      {'Earnings and Cashback will be visible after your first gameplay'}
                    </CustomText>
                  </CustomView>
                  <CustomImage source={getImage('image_rakeback_icon')} style={styles.RakeBackIcon} />
                </CustomImageBackground>
              )
              : (
                <>
                  {HeaderRow('SAVINGS TILL NOW')}
                  <AicCurrentWeekRakebackSummary currentWeekRakeback={dashboardData?.earnings?.currentWeekRakeback} containerStyle={styles.WeeklySummaryContainer} testId={'aic-current-week-rakeback-summary'}/>
                  {(
                    <CustomImageBackground source={getImage('image_aic_savings_bg')} resizeMode={'stretch'} style={styles.EarningsViewContainer} testID={'aic-savings'}>
                      <CustomView style={styles.Row}>
                        <CustomView style={styles.TotalSavingsContainer}>
                          <CustomText style={styles.TotalSavingsValue}>
                            {'₹'}
                            {convertNumberToCommasKLC(dashboardData?.earnings?.lifetimeBenefits?.totalAmount) || 0}
                          </CustomText>
                          <CustomTouchableOpacity style={styles.RowCenter} onPress={() => {
                            navigation.navigate('AICActionHistory')
                            trackEventCleverTap(TRACK_EVENTS.AIC_DB_ALL_TIME_SAVINGS_CLICKED, store.AuthStore, {
                              amount_saved: dashboardData?.earnings?.lifetimeBenefits?.totalRakebackAmount,
                              boosted_rb: dashboardData?.earnings?.lifetimeBenefits?.rakebackPowerupAmount,
                              standard_rb: dashboardData?.earnings?.lifetimeBenefits?.rakebackAmount,
                              all_time_savings: dashboardData?.earnings?.lifetimeBenefits?.totalAmount,
                              discounted_buyin: dashboardData?.earnings?.lifetimeBenefits?.ticketDiscountedAmount,
                              withdrawal_fee: dashboardData?.earnings?.lifetimeBenefits?.withdrawFeeSavedAmount
                            })
                          }}>
                            <CustomText style={styles.TotalSavingsText}>{'ALL-IN CLUB Savings'}</CustomText>
                            <Icon name={'ios-arrow-forward'} color={colors.palette.grey373} size={14} />
                          </CustomTouchableOpacity>
                        </CustomView>
                        <CustomImage source={getImage('image_rakeback_icon')} style={styles.RakeBackIcon} />
                      </CustomView>
                      <CustomView>
                        <CustomText style={styles.EarningsSourceText}>{'Your Savings Breakdown'}</CustomText>
                        <CustomView style={styles.EarningDetailRow}>
                          <CustomTouchableOpacity
                            style={styles.InviteCardRow}
                            onPress={() => {
                              setEarningsViewCollapsed(!earningsViewCollapsed)
                              trackEventCleverTap(TRACK_EVENTS.AIC_DB_SAVINGS_TOGGLE_CLICKED, store.AuthStore, {
                                widget: 'all_time',
                                status: earningsViewCollapsed ? 'expanded' : 'collapsed',
                                amount_saved: dashboardData?.earnings?.lifetimeBenefits?.totalRakebackAmount,
                                boosted_rb: dashboardData?.earnings?.lifetimeBenefits?.rakebackPowerupAmount,
                                standard_rb: dashboardData?.earnings?.lifetimeBenefits?.rakebackAmount,
                                all_time_savings: dashboardData?.earnings?.lifetimeBenefits?.totalAmount
                              })
                            }}
                          >
                            <CustomText style={styles.EarningDetailTitle}>{'Cashback Earned'}</CustomText>
                            <CustomView style={styles.ChevronIconContainer}>
                              <Icon
                                name={'play'}
                                size={6}
                                color={colors.palette.black00}
                                style={earningsViewCollapsed ? styles.ChevronUpIcon : styles.ChevronDownIcon}
                              />
                            </CustomView>
                          </CustomTouchableOpacity>
                          <CustomView style={styles.Flex1} />
                          <CustomText style={styles.EarningDetailValue}>
                            {'₹'}
                            {dashboardData?.earnings?.lifetimeBenefits?.totalRakebackAmount}
                          </CustomText>
                        </CustomView>
                        <Collapsible collapsed={earningsViewCollapsed}>
                          <CustomView style={styles.CollapsedView}>
                            <CustomView style={styles.RowCenter}>
                              <CustomImage source={getImage('image_aic_enter_icon')} style={styles.EnterIcon} />
                              <CustomText style={styles.EarningCollapsedTitle}>{'Standard Cashback'}</CustomText>
                              <CustomView style={styles.Flex1} />
                              <CustomText style={styles.EarningCollapsedValue}>
                                {'₹'}
                                {dashboardData?.earnings?.lifetimeBenefits?.rakebackAmount}
                              </CustomText>
                            </CustomView>
                            <CustomView style={styles.Height10} />
                            <CustomView style={styles.RowCenter}>
                              <CustomImage source={getImage('image_aic_enter_icon')} style={styles.EnterIcon} />
                              <CustomText style={styles.EarningCollapsedTitle}>{'Boosted Cashback'}</CustomText>
                              <CustomView style={styles.Flex1} />
                              <CustomText style={styles.EarningCollapsedValue}>
                                {'₹'}
                                {dashboardData?.earnings?.lifetimeBenefits?.rakebackPowerupAmount}
                              </CustomText>
                            </CustomView>
                          </CustomView>
                        </Collapsible>
                        <CustomView style={styles.EarningDetailRow}>
                          <CustomText style={styles.EarningDetailTitle}>{'Discounted Tournaments'}</CustomText>
                          <CustomView style={styles.Flex1} />
                          <CustomText style={styles.EarningDetailValue}>
                            {'₹'}
                            {dashboardData?.earnings?.lifetimeBenefits?.ticketDiscountedAmount}
                          </CustomText>
                        </CustomView>
                        <CustomView style={styles.EarningDetailRow}>
                          <CustomText style={styles.EarningDetailTitle}>{'Withdrawal Processing Fee Waived'}</CustomText>
                          <CustomView style={styles.Flex1} />
                          <CustomText style={styles.EarningDetailValue}>
                            {'₹'}
                            {dashboardData?.earnings?.lifetimeBenefits?.withdrawFeeSavedAmount}
                          </CustomText>
                        </CustomView>
                      </CustomView>
                    </CustomImageBackground>
                  )}
                </>
              )}
            {HeaderRow('POWER-UPS')}
            <AICPowerUpCard
              powerUp={dashboardData?.powerUp}
              onActivate={onPressActivate}
              onInfoIconPress={() => openAicBenefitsModal(AicBenefitsModalType.POWER_UP_MEMBER)}
              refreshPage={refreshPage}
              monthlyRenewDate={dashboardData?.monthlyRenewDate}
              runPowerUpAnimation={runPowerUpAnimation}
              setRunPowerUpAnimation={setRunPowerUpAnimation}
              testId={'aic-power-up'}
            />
            {aicSections.discountedTickets && dashboardData.discountedTournaments?.length > 0 && <CustomView style={styles.DiscountedTicketsContainer} testID={'aic-discounted-tournaments'}>
              <CustomImage source={getImage('image_discounted_tickets_bottom_bg')} style={styles.DiscountedTicketsBottomBg} />
              <CustomImage source={getImage('image_discounted_tickets_top_bg')} style={styles.DiscountedTicketsTopBg} />
              {HeaderRow('DISCOUNTED TOURNAMENTS')}
              <CustomView style={styles.TicketContainer} >
                {dashboardData.discountedTournaments?.slice(0, 2).map((item) => (
                  <DiscountTicketItem data={item} key={item.tourneyId} />
                ))}
              </CustomView>
              <CustomTouchableOpacity style={styles.ViewAllTickets} onPress={() => {
                navigation.navigate('AICDiscountedTickets')
                trackEventCleverTap(TRACK_EVENTS.AIC_DB_TOURNAMENT_CLICKED, store.AuthStore, {
                  view_all_tournaments: true
                })
              }}>
                <CustomText style={styles.ViewAllText}>{'View All'}</CustomText>
              </CustomTouchableOpacity>
            </CustomView>}
            {HeaderRow('FEEL THE PRIVILEGE')}

            {aicSections.freeWithdrawal && (
              <AicWithdrawCount
                totalWithdrawCount={totalFreeWithdrawalCount}
                availableWithdrawCount={availableFreeWithdrawalCount}
                onInfoPress={() => setIsCountModalVisible(true)}
                containerStyle={styles.AICWithdrawCount}
                isLessThanMonthPackage={isLessThanMonthPackage}
                testId={'aic-avail-withdraw-count'}
              />
            )}
            {aicSections.inviteFriends && <CustomImageBackground source={getImage('image_aic_card_bottom_star_bg')} style={styles.InviteCard} resizeMode="stretch" testID={'aic-extend-privilege'}>
              <CustomView style={styles.InviteCardRow}>
                <CustomView style={styles.InviteCardCell1}>
                  <CustomText style={styles.InviteTitleText} numberOfLines={1}>
                    {inviteLeft
                      ? 'Extend the Privilege'
                      : 'Privilege Extended'}
                  </CustomText>
                  {renderEndDate()}
                </CustomView>
                <CustomImage source={getImage('image_aic_invite_speaker')} style={styles.InviteSpeakerIcon} resizeMode={'contain'} />
              </CustomView>
              <CustomView style={styles.InviteCardRow2}>
                <CustomView style={styles.InviteCardCell1}>
                  <LinearGradient
                    colors={[colors.palette.whiteF3, colors.palette.goldF5E]}
                    start={{ x: 0, y: 0 }} // Start point (top-left corner)
                    end={{ x: 0.91, y: 1 }} // End point to match the 91deg angle
                    style={styles.InviteLeft}
                  >
                    <CustomText style={styles.InviteLeftText}>{`${inviteLeft} invite left`}</CustomText>
                  </LinearGradient>
                </CustomView>
                <CustomTouchableOpacity
                  disabled={!inviteLeft}
                  style={[styles.InviteButton, !inviteLeft && styles.InviteButtonDisabled]}
                  onPress={() => {
                    setIsInviteVisible(true)
                    trackEventCleverTap(TRACK_EVENTS.AIC_WIDGET_CLICKED, store.AuthStore, {
                      source: 'db',
                      widget_type: 'invite_friends',
                      aicMember: true
                    })
                  }}
                >
                  {!inviteLeft && <CustomImage source={getImage('image_aic_lock_icon')} style={styles.AICLockIcon} />}
                  <CustomText style={styles.InviteText}>{'Invite'}</CustomText>
                </CustomTouchableOpacity>
              </CustomView>
            </CustomImageBackground>}
            {aicSections.changeAppIcon && showAppIconChangeCard && <CustomTouchableOpacity onPress={() => setAicIconChangeModalVisible(true)} testID={'aic-change-app-icon'}>
              <CustomImageBackground
                source={getImage('image_aic_card_top_star_bg')}
                style={styles.FeelPrivelegesContainer}
                resizeMode={'stretch'}
              >
                <CustomView style={styles.AllInLeftSideLogoText}>
                  <CustomView style={styles.CircularBackground}>
                    <CustomImage source={ (isDynamicIconEnabled && !!aicIconImage) ? { uri: aicIconImage } :  getImage('image_aic_pb_golden_logo')} style={styles.PBGoldenLogo} />
                  </CustomView>
                  <CustomView style={styles.TextContainer}>
                    <CustomText style={styles.ChangeAppIconStyle}>{'Upgrade Your App Icon'}</CustomText>
                    <CustomText style={styles.OnlyForAllInStyle}>{'Exclusive for ALL-IN CLUB members'}</CustomText>
                  </CustomView>
                </CustomView>
                <CustomView style={styles.AicArrowContainer}>
                  <Icon name="more-arrow" size={12} color={colors.palette.gre7A7} />
                </CustomView>
              </CustomImageBackground>
            </CustomTouchableOpacity>}
            <CustomTouchableOpacity style={styles.ViewAllBenefits} onPress={() => {
              navigation.navigate('AICBenefitsScreen')
              trackEventCleverTap(TRACK_EVENTS.AIC_WIDGET_CLICKED, store.AuthStore, {
                source: 'db',
                widget_type: 'app_icon',
                aicMember: true
              })
            }}>
              <CustomText style={styles.ViewAllBenefitsText}>{'View All Privileges'}</CustomText>
            </CustomTouchableOpacity>
            {HeaderRow('FAQs')}
            <FaqSection />
            <CustomTouchableOpacity style={styles.TermsConditionsContainer} onPress={handleTermPress}>
              <CustomView style={styles.TermsConditionsIconContainer}>
                <CustomImage source={getImage('image_aic_terms_conditions_icon')} style={styles.TermsConditionsIcon} />
              </CustomView>
              <CustomText style={styles.TermsConditionsText}>{'View all Terms and Conditions'}</CustomText>
              <Icon name={'ios-arrow-forward'} color={colors.palette.greyA6A} size={20} />
            </CustomTouchableOpacity>
          </ReanimatedScrollView>

        )}
      <AicIconChangeModal
        isVisible={isAicIconChangeModalVisible}
        onModalHide={() => setAicIconChangeModalVisible(false)}
        successCallback={() => {
          setShowAppIconChangeCard(false)
          setShowaicIconChangeSuccessModal(true)
        }}
        defaultIconImage={defaultIconImage}
        aicIconImage={aicIconImage}
        isDynamicIconEnabled={isDynamicIconEnabled}
        defaultIconName={defaultIconName}
      />
      {showInviteModal && <AicInviteModal refreshPage={refreshPage} onModalHide={() => setIsInviteVisible(false)} isVisible={isInviteVisible} />}
      <AICBenefitsInfoModal
        aicBenefitsModalType={aicBenefitsModalType}
        onModalHide={closeAicBenefitsModal}
        onCancel={() => {
          closeAicBenefitsModal()
          trackEventCleverTap(TRACK_EVENTS.AIC_POWER_UP_MODAL_CLICKED, store.AuthStore, {
            cta: 'cancel'
          })
        }}
        ctaCallback={onProceedActivate}
        benefitsData={{
          powerUpCount: dashboardData?.powerUp?.totalPowerUpCount,
          powerUpDurationInHours: dashboardData?.powerUp?.powerUpDurationInHours
        }}
      />
      <AICWithdrawCountModal isVisible={isCountModalVisible}
        onModalHide={() => setIsCountModalVisible(false)}
        aicTotalWithdrawCount={dashboardData?.freeWithdrawal?.totalCount}
        aicAvailableWithdrawCount={dashboardData?.freeWithdrawal?.totalCount - dashboardData?.freeWithdrawal?.usedCount}
        expiryDate={dashboardData?.membershipExpiryDate}
        standardTotalWithdrawCount={standardFreeTotalCount}
        standardAvailableWithdrawCount={standardFreeAvailableCount}
        monthlyExpiryDate={dashboardData?.monthlyExpiryDate}
        monthlyRenewDate={dashboardData?.monthlyRenewDate}
      />
      {Device.isAndroid && <AicIconChangeSuccessModal isVisible={showaicIconChangeSuccessModal} onModalHide={() => { setShowaicIconChangeSuccessModal(false) }} />}
      <ScreenHeader backButtonColor={colors.palette.gre7A7} containerStyle={[styles.HeaderStyle, styles.ScreenHeaderContainer]} />
      <Reanimated.View style={[styles.ScreenHeaderContainer, headerAnimatedStyle]}>
        <CustomImage source={getImage('image_aic_header_bg')} style={styles.HeaderBg} resizeMode={'stretch'} />
        <ScreenHeader title="ALL-IN CLUB" containerStyle={styles.HeaderStyle} />
      </Reanimated.View>
    </CustomView>
  )
})
