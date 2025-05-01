import { ViewStyle } from 'react-native'
import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { HEADER_HEIGHT } from '@constants'

const AIC_MEMBER_CARD_ASPECT_RATIO = 176 / 328

export const makeStyles = createStyleSheet((colors) => ({
  MainContainer: {
    backgroundColor: colors.palette.white,
    flex: 1
  },
  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    elevation: 7
  } as ViewStyle,
  InfoCardContainer: {
    backgroundColor: colors.palette.whiteF3,
    borderRadius: 8,
    flex: 1,
    marginVertical: 8,
    marginHorizontal: 8,
    paddingVertical: 16,
    paddingHorizontal: 16
  },
  TitleText: {
    color: colors.palette.brownAE,
    fontSize: 18,
    fontFamily: fonts.bold
  },
  SubTitleText: {
    color: colors.palette.grey373,
    fontSize: 12,
    fontFamily: fonts.semibold
  },
  InfoText: {
    color: colors.palette.gre7A7,
    fontSize: 14,
    fontFamily: fonts.medium
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  Row: {
    flexDirection: 'row'
  },
  EnterIcon: {
    width: 12,
    height: 12,
    marginRight: 4
  },
  HeaderRow: {
    marginVertical: 32,
    flexDirection: 'row',
    alignItems: 'center'
  },
  HeaderText: {
    color: colors.palette.grey909,
    fontSize: 14,
    fontFamily: fonts.semibold,
    letterSpacing: 1.12
  },
  HeaderGradient: {
    height: 1,
    flex: 1
  },
  VerticleLines: {
    marginHorizontal: 2,
    flexDirection: 'row',
    alignItems: 'center'
  },
  FirstLine: {
    backgroundColor: colors.palette.black020,
    height: 5,
    width: 1,
    marginHorizontal: 2
  },
  SecondLine: {
    backgroundColor: colors.palette.black020,
    height: 9,
    width: 1,
    marginHorizontal: 2
  },
  ThirdLine: {
    backgroundColor: colors.palette.black020,
    height: 13,
    width: 1,
    marginHorizontal: 2
  },
  RightPart: {
    transform: [{ rotateZ: '180deg' }],
    flexDirection: 'row',
    alignItems: 'center'
  },

  HeaderContainer: {
    marginTop: 30 + HEADER_HEIGHT,
    alignItems: 'center'
  },

  WelcomeText: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.semibold
  },

  MemberCardDetails: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    right: 18,
    flexDirection: 'row',
    alignItems: 'center'
  },

  MemberCardTitle: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    opacity: .75
  },

  MemberCardExpiryText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'right',
    opacity: .75
  },

  MemberCardValue: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.semibold,
    marginTop: 4,
  },

  AICCardIcon: {
    width: Device.screenWidth - 32,
    height: AIC_MEMBER_CARD_ASPECT_RATIO * (Device.screenWidth - 32)
  },

  AicLogoContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  AicLogoIcon: {
    width: 60,
    height: 68
  },

  AICCard: {
    marginTop: 27,
    width: Device.screenWidth - 32,
    height: AIC_MEMBER_CARD_ASPECT_RATIO * (Device.screenWidth - 32)
  },
  AICCardBg: {
    width: Device.screenWidth,
    height: 400,
    position: 'absolute',
    top: 0,
    left: 0
  },
  AICCardContainer: {
    alignItems: 'center'
  },
  PowerUpCard: {
    height: 167,
    marginHorizontal: 16
  },
  CardsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8
  },
  HowToJoinText: {
    color: colors.palette.grey373,
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginBottom: 4
  },
  HowToJoinContainer: {
    marginHorizontal: 16,
    borderRadius: 20,
    backgroundColor: colors.palette.whiteF3,
    padding: 24
  },
  HowToJoinHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32
  },
  HowToJoinTextContainer: {
    alignItems: 'center',
    marginHorizontal: 8
  },
  HowToJoinTitle: {
    color: colors.palette.grey373,
    fontSize: 12,
    fontFamily: fonts.semibold
  },
  HowToJoinSubTitle: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    fontFamily: fonts.medium
  },
  Flex1: {
    flex: 1
  },
  HowToJoinLineContainer: {
    marginVertical: 12
  },
  HowToJoinLine: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: colors.palette.grey909,
    transform: [{ rotateZ: '90deg' }],
    width: 24
  },
  IconContainer: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16
  },
  InviteIcon: {
    width: 32,
    height: 32
  },
  AicPbIcon: {
    width: 24,
    height: 34
  },
  AICIcon: {
    width: 28,
    height: 32
  },
  BottomCTAContainer: {
    paddingHorizontal: 8,
    paddingTop: 16,
    paddingBottom: 50,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    borderRadius: 0
  },
  InvoiceButton: {
    flex: 1,
    borderColor: colors.palette.blue67,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    minHeight: 48
  },
  ActivateButton: {
    backgroundColor: colors.palette.black281,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 32
  },
  Gap: {
    width: 16
  },
  InvoiceText: {
    color: colors.palette.blue67,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  ActivateText: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.semibold
  },

  NoEarningsCard: {
    borderRadius: 12,
    backgroundColor: colors.palette.whiteF3,
    padding: 16,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },

  NoEarningsContainer: {
    marginTop: 32
  },

  NoEarningsTextContainer: {
    flex: 1,
    marginRight: 50
  },

  NoEarningsText: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginTop: 4
  },
  NoEarningsTitle: {
    color: colors.palette.goldAE,
    fontSize: 14,
    fontFamily: fonts.bold
  },
  RakeBackIcon: {
    width: 44,
    height: 44
  },

  DiscountedTicketsTopBg: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 76,
    height: 76
  },

  DiscountedTicketsBottomBg: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 76,
    height: 76
  },

  TicketContainer: {
    marginHorizontal: 16,
    marginTop: -8
  },

  ChevronIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.greyED,
    height: 16,
    width: 16,
    borderRadius: 4,
    marginLeft: 4
  },

  ChevronDownIcon: {
    transform: [{ rotate: '-90deg' }]
  },

  ChevronUpIcon: {
    transform: [{ rotate: '90deg' }]
  },

  EarningsViewContainer: {
    borderRadius: 24,
    backgroundColor: colors.palette.whiteF3,
    marginHorizontal: 16,
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 24
  },
  TotalSavingsValue: {
    color: colors.palette.grey373,
    fontSize: 32,
    fontFamily: fonts.semibold
  },
  TotalSavingsText: {
    color: colors.palette.grey373,
    fontSize: 12
  },
  TotalSavingsContainer: {
    paddingBottom: 16,
    borderBottomColor: colors.palette.greyE9E,
    borderBottomWidth: 1,
    flex: 1,
    marginRight: 55
  },
  EarningsSourceText: {
    color: colors.palette.grey373,
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginTop: 20,
    marginBottom: 6
  },
  EarningDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6
  },
  EarningDetailTitle: {
    color: colors.palette.grey373,
    fontSize: 12,
    fontFamily: fonts.medium
  },
  EarningDetailValue: {
    color: colors.palette.grey373,
    fontSize: 14,
    fontFamily: fonts.semibold
  },
  EarningCollapsedTitle: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    fontFamily: fonts.medium
  },
  EarningCollapsedValue: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    fontFamily: fonts.medium
  },
  CollapsedView: {
    marginBottom: 7,
    marginTop: 3
  },
  Height10: {
    height: 10
  },
  WeeklySummaryTitle: {
    color: colors.palette.grey373,
    fontSize: 14,
    fontFamily: fonts.semibold
  },

  WeeklySummaryContainer: {
    marginBottom: 16
  },
  WeeklyDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12
  },
  WeeklyCollapsedView: {
    marginTop: 9
  },
  WeeklyInfoContainer: {
    borderRadius: 8,
    backgroundColor: colors.palette.yellowB8,
    paddingVertical: 4,
    paddingHorizontal: 16,
    marginTop: 12,
    alignItems: 'center'
  },
  WeeklyInfoText: {
    color: colors.palette.grey373,
    fontSize: 10
  },
  DiscountedTicketsContainer: {
    backgroundColor: colors.palette.whiteF3,
    marginTop: 32
  },
  ViewAllTickets: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 24,
    marginBottom: 32
  },
  ViewAllText: {
    color: colors.palette.gre7A7,
    fontSize: 14,
    fontFamily: fonts.medium
  },
  AllInClubText: {
    fontSize: 36,
    fontFamily: fonts.bold
  },

  InviteCard: {
    borderRadius: 12,
    backgroundColor: colors.palette.whiteF3,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 24
  },
  AICWithdrawCount: {
    marginBottom: 0
  },
  InviteTitleText: {
    color: colors.palette.grey373,
    fontSize: 14,
    fontFamily: fonts.semibold
  },
  InviteSubText: {
    marginTop: 4,
    color: colors.palette.grey909,
    fontSize: 12
  },
  InviteSubTextBold: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.semibold
  },
  InviteCardRow: {
    flexDirection: 'row'
  },
  InviteCardRow2: {
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'flex-end'
  },
  InviteCardCell1: {
    flex: 1,
    alignItems: 'flex-start'
  },
  InviteLeft: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.brown614,
    paddingHorizontal: 8,
    paddingVertical: 4
  },
  InviteLeftText: {
    color: colors.palette.orange61,
    fontSize: 12,
    fontFamily: fonts.semibold
  },
  InviteSpeakerIcon: {
    width: 30,
    height: 28
  },
  InviteButton: {
    backgroundColor: colors.palette.gold2E,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 31,
    paddingVertical: 10
  },
  InviteButtonDisabled: {
    backgroundColor: colors.palette.grey909
  } as ViewStyle,
  AICLockIcon: {
    width: 12,
    height: 16,
    marginRight: 8
  },
  InviteText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.semibold
  },
  BoldText: {
    fontFamily: fonts.bold
  },
  HeaderBg: {
    width: '100%',
    height: '100%',
    position: 'absolute'
  },
  HeaderStyle: {
    backgroundColor: colors.palette.transparent
  },
  ScreenHeaderContainer: {
    position: 'absolute',
    top: 0,
    zIndex: 5
  },
  ScrollView: {
    paddingBottom: 30
  },
  ViewAllBenefits: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32
  },
  ViewAllBenefitsText: {
    color: colors.palette.gold2E,
    fontSize: 14,
    fontFamily: fonts.medium
  },
  TermsConditionsIcon: {
    width: 16,
    height: 16
  },
  TermsConditionsContainer: {
    backgroundColor: colors.palette.whiteF3,
    borderRadius: 16,
    padding: 8,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 32
  },
  TermsConditionsIconContainer: {
    backgroundColor: colors.palette.white,
    padding: 8,
    borderRadius: 8
  },
  TermsConditionsText: {
    color: colors.palette.grey373,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginHorizontal: 8,
    flex: 1
  },
  FeelPrivelegesContainer: {
    borderRadius: 16,
    backgroundColor: colors.palette.whiteF3,
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden'
  },
  AllInLeftSideLogoText: {
    flexDirection: 'row',
    alignItem: 'center'
  },
  CircularBackground: {
    padding: 8,
    borderRadius: 100,
    backgroundColor: colors.palette.white174,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 13
  },
  PBGoldenLogo: {
    width: 37,
    height: 37,
    flexShrink: 0
  },
  TextContainer: {
    flexDirection: 'column',
    justifyContent: 'center'
  },
  ChangeAppIconStyle: {
    color: colors.palette.brownAE,
    fontFamily: fonts.bold,
    fontSize: 14,
    lineHeight: 20
  },
  OnlyForAllInStyle: {
    color: colors.palette.gre7A7,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: -0.24,
    marginTop: 4
  },
  AicArrowContainer: {
    marginRight: 24
  },
  AICArrowIcon: {
    height: 12,
    width: 6
  }
}))
