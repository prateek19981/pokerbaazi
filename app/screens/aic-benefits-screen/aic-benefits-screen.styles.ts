import { StyleSheet } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { HEADER_HEIGHT } from '@constants'

export const makeStyles = (colors) => StyleSheet.create({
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
    marginVertical: 24,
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
    marginTop: 30 + HEADER_HEIGHT,
    width: 235,
    height: 346
  },
  AICCardBg: {
    width: Device.screenWidth,
    height: 400,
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
    transform: [ { rotateZ: '90deg' }],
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

  HeaderContainer: {
    marginTop: 59,
    alignItems: 'center',
    marginBottom: 16
  },

  DiamondIcon: {
    fontSize: 13
  },

  HeaderSubText: {
    color: colors.palette.grey373,
    fontSize: 14,
    lineHeight: 18,
    fontFamily: fonts.medium,
    marginTop: 16
  },

  WelcomeText: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.semibold
  },
  AllInClubText: {
    lineHeight: 42,
    fontSize: 36,
    fontFamily: fonts.bold,
    marginTop: 4,
    letterSpacing: -1.44
  },
  BoldText: {
    fontFamily: fonts.bold
  },
  ScreenHeaderContainer: {
    position: 'absolute',
    top: 0,
    zIndex: 5
  },
  ScrollView: {
    paddingBottom: 30
  }
})
