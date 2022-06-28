import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

const TOTAL_WIDTH = Device.windowWidth - 32

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: Device.isAndroid ? Device.tabBarHeight : Device.tabBarHeight + 15
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    height: Device.screenHeight - 550
  } as ViewStyle,

  EarnMoreBanner: {
    height: "100%",
    width: '100%',
  },

  NoFriendsInvitedBanner: {
    overflow: "hidden",
    borderRadius: 6,
    width: '100%',
    height: TOTAL_WIDTH / 2.1413
  },

  Row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  ButtonText: {
    fontSize: 14,
    color: colors.palette.white,
  },

  WithdrawNowButton: {
    flex: 1,
    backgroundColor: colors.palette.cyan0F,
    marginRight: 7,
    marginVertical: 16,
  },

  NudgeButton: {
    flex: 1,
    backgroundColor: colors.palette.green800,
    height: 40,
    width: Device.screenWidth / 2.20,
    textAlign: "center",
    alignSelf: "center",
    marginVertical: 16,
  },

  FriendsEarningBanner: {
    width: '100%',
    marginBottom: 24,
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: "hidden",
    justifyContent: 'space-around',
    height: TOTAL_WIDTH / 2.253
  },

  ViewAllBannerButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    margin: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingLeft: 20
  },

  ViewAllButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    marginRight: 8
  },
  TestimonialContainer: {
    paddingBottom: 35,
    backgroundColor: colors.palette.whiteFA,
    marginHorizontal: -16,
  } as ViewStyle,
})
