import { createStyleSheet } from '@theme'
import { ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = createStyleSheet((colors) => ({
  InfoModalContainer: {} as ViewStyle,
  MainContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black00,
    height: Device.screenHeight
  },
  ScrollViewContainer: {
    width: '100%',
    height: Device.screenHeight
  },
  ScrollViewContentContainer: {},
  TopContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.black00,
    paddingBottom: 40
  },
  Avatar: {
    width: 68,
    height: 68
  },
  AvatarOutline: {
    width: 104,
    height: 104,
    position: 'absolute'
  },
  AvatarContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
    marginTop: 6
  },
  RankText: {
    position: 'absolute',
    fontSize: 12,
    zIndex: 3,
    color: colors.palette.black,
    fontFamily: fonts.bold,
    bottom: 0
  },
  UserNameText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.bold,
    textAlign: 'center',
    color: colors.palette.white
  },
  MedalText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.greyD3D
  },
  LocationText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.greyD3D,
    paddingVertical: 4
  },
  MiddleContainer: {
    alignItems: 'center',
    paddingHorizontal: 16,
    flexGrow: 1
  },
  MedalWrapperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 8,
    paddingHorizontal: 30,
    marginTop: 4
  },
  MedalWrapper: {
    flexDirection: 'row',
    marginRight: 8,
    alignItems: 'center'
  },
  MedalIcon: {
    width: 20,
    height: 22
  },
  RewardContainer: {
    borderRadius: 16,
    marginTop: 33,
    marginHorizontal: 32,
    borderWidth: 1,
    borderColor: colors.palette.black,
    backgroundColor: colors.palette.grey09
  },
  GoldenContainer: {
    borderColor: colors.palette.gold40,
    borderWidth: 1,
    backgroundColor: colors.palette.yellow016,
    maxHeight: 180
  },
  GoldenText: {
    color: colors.palette.yellowF7
  },
  RewardTopContainer: {
    marginHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  RewardMainText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    color: colors.palette.greyE9E,
    paddingHorizontal: 8,
    paddingVertical: 4
  },
  RewardBottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16
  },
  ImageWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
    borderColor: colors.palette.greyE9E,
    borderWidth: 0.5,
    paddingVertical: 8,
    paddingHorizontal: 4,
    marginRight: 12
  },
  RewardSubContainerLeft: {
    flex: 1,
    flexDirection: 'row',
    // justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 16
  },
  RewardSubContainerRight: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingRight: 21
  },
  JustifyBetween: {
    justifyContent: 'space-between'
  },
  MedalsImage: {
    width: 28,
    height: 19
  },
  RewardSubText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },
  RewardSubSecondaryText: {
    fontSize: 11,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.grayBE
  },
  Divider: {
    height: '100%',
    width: 1.5
  },
  MoneyImage: {
    width: 24,
    height: 19,
    marginVertial: 4,
    marginHorizontal: 2
  },
  Star: {
    width: 10,
    height: 10
  },
  IconStyle: {
    width: 32,
    height: 32,
    marginRight: 8
  },
  BottomContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 34,
    borderTopWidth: 1,
    borderColor: colors.palette.black212,
    backgroundColor: colors.palette.black0C,
    paddingHorizontal: 16
  },
  BottomText: { fontSize: 12, lineHeight: 24, color: colors.palette.grayBE, marginVertical: 8 },
  ShareIcon: {
    width: 24,
    height: 24,
    marginRight: 8
  },
  Row: { flexDirection: 'row' },
  ShareText: { fontSize: 16, fontFamily: fonts.medium, lineHeight: 24, color: colors.palette.yellowE1C },
  ShareButtomContainer: {
    paddingVertical: 12,
    width: '100%',
    borderWidth: 1,
    borderColor: colors.palette.yellowE1C,
    backgroundColor: colors.palette.transparent,
    borderRadius: 8,
    alignItems: 'center'
  },
  TicketImage: {
    width: '100%',
    height: (Device.screenWidth - 64) * (98 / 264)
  },
  Trophy: {
    width: 134,
    height: 152,
    marginBottom: 26,
    marginTop: 20
  },
  BgImage: {
    width: Device.screenWidth,
    height: Device.screenWidth * (416 / 377),
    position: 'absolute',
    zIndex: -1,
    left: 2,
    overflow: 'hidden',
    top: -35
  },
  CrossIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 4,
    borderRadius: 120,
    backgroundColor: colors.palette.black55,
    justifyContent: 'center',
    alignItems: 'center'
  }
}))
