import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'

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
  },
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
  AICCard: {
    marginTop: (80 / 800) * Device.screenHeight,
    width: (220 / 360) * Device.screenWidth,
    height: (326 / 800) * Device.screenHeight
  },
  AICCardBg: {
    width: Device.screenWidth,
    height: (Device.screenHeight / 700 ) * (360),
    position: 'absolute',
    top: 0,
    left: 0
  },
  AICLockIcon: {
    width: 12,
    height: 16,
    marginRight: 8
  },

  AICCardContainer: {
    height: Device.screenHeight,
    width: Device.screenWidth,
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    justifyContent: 'center',
    zIndex: 0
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
  AicLogoIcon: {
    width: 11,
    height: 13,
    marginRight: 6
  },
  AllInClubText: {
    fontSize: 14,
    fontFamily: fonts.bold
  },
  BoldText: {
    fontFamily: fonts.bold
  },
  MediumText: {
    fontFamily: fonts.medium
  },
  HowToJoinContainer: {
    marginHorizontal: 16,
    borderRadius: 20,
    backgroundColor: colors.palette.whiteF3,
    padding: 24,
    paddingHorizontal: 16,
    marginTop: 32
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
    fontSize: 14,
    fontFamily: fonts.semibold
  },
  HowToJoinSubTitle: {
    color: colors.palette.gre7A7,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginTop: 4
  },
  Flex1: {
    flex: 1
  },
  HowToJoinLineContainer: {
    marginVertical: 4,
    overflow: 'hidden',
    width: 1,
    marginLeft: 24
  },
  HowToJoinLine: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: colors.palette.grey909,
    transform: [ { rotateZ: '90deg' }],
    width: 24
  },
  IconContainer: {
    width: 50,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6
  },
  InviteIcon: {
    width: 50,
    height: 50
  },
  AicPbIcon: {
    width: 24,
    height: 34
  },
  AICIcon: {
    width: 50,
    height: 50
  },
  BottomCTAContainer: {
    paddingHorizontal: 8,
    paddingTop: 16,
    paddingBottom: 34,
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
  BenefitsCardsStyle: {
    backgroundColor: colors.palette.white
  },
  RepeatButton: {
    flex: 1,
    backgroundColor: colors.palette.grey909,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    minHeight: 48
  },
  Gap: {
    width: 16
  },
  InvoiceText: {
    color: colors.palette.blue67,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  RepeatText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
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
    paddingBottom: 30,
    flexGrow: 1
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
  RenewContainer: {
    marginTop: 32,
    marginBottom: 0
  },
  BenefitsContainer: {
    marginTop: 8
  },
  TermsConditionsText: {
    color: colors.palette.grey373,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginHorizontal: 8,
    flex: 1
  },
  VideoContainer: {
    width: Device.screenWidth,
    height: Device.screenHeight,
    backgroundColor: colors.palette.white,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  },
  ButtonStyle: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.palette.yellowB5,
    height: 48,
    flex: 1
  },
  ButtonTextStyle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  },
  BottomJoinNow: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    borderWidth: 4,
    borderColor: colors.palette.greyE9E,
    borderRadius: 0
  },
  BenefitCardsContainer: {
    backgroundColor: colors.palette.white,
    zIndex: 1
  }
}))
