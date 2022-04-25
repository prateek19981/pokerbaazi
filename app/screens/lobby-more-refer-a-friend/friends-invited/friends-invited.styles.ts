import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const SCREEN_HEIGHT = Device.screenHeight

const BOTTOM_PADDING = Device.isAndroid ? Device.tabBarHeight : Device.tabBarHeight + 23

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  LoaderContainer: {
    flex: 1,
    height: SCREEN_HEIGHT - (SCREEN_HEIGHT / 1.3)
  } as ViewStyle,

  FriendReferralStage: {
    flexDirection: 'row',
    marginTop: 27,
  } as ViewStyle,

  CardView: {
    flex: 1,
    marginHorizontal: 16,
    marginVertical: 6,
    paddingVertical: 4,
  } as ViewStyle,

  AnimationContainer: {
    marginHorizontal: 27,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  TopContent: {
    flex: 1,
  } as ViewStyle,

  MiddleContent: {
    flex: 1,
  } as ViewStyle,

  ContentValue: {
    fontSize: 16,
    textAlign: 'left',
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
  } as TextStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
  } as TextStyle,

  MoneyEarned: {
    marginRight: 5,
    height: 16,
    width: 16,
  } as ImageStyle,

  ShareButton: {
    marginRight: 20,
    height: 16,
    width: 16,
  } as ImageStyle,

  RowCentered: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  NudgeButtonContainer: {
    height: '100%',
    width: 25,
    justifyContent: "center",
    marginRight: 10
  },

  NoOfDaysText: {
    fontSize: 10,
    color: colors.palette.red49
  },

  FilterView: {
    backgroundColor: colors.screenBackgroundColorLow,
    paddingTop: 10,
    paddingBottom: 6,
    paddingLeft: 10,
    paddingRight: 20
  },

  MV10: {
    marginVertical: 15
  },

  FlatListContainer: {
    paddingBottom: 8,
  },

  StageContainer: {
    marginTop: Device.isAndroid ? 4 : 2
  },

  ActivityIndicator: {
    marginVertical: 20,
    paddingBottom: BOTTOM_PADDING
  } as ViewStyle,

  BlankView: {
    height: BOTTOM_PADDING
  } as ViewStyle,

  ListView: {
    zIndex: 1
  } as ViewStyle,

  Arrow: {
    color: isDark ? colors.palette.white : colors.palette.grey9E
  }
})
