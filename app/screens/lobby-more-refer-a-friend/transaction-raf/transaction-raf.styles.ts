import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const SCREEN_HEIGHT = Device.screenHeight

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  LoaderContainer: {
    flex: 1,
    height: SCREEN_HEIGHT - (SCREEN_HEIGHT / 1.5)
  } as ViewStyle,

  TransactionContainer: {
    justifyContent: 'center',
    marginHorizontal: 15,
  },

  FilterContainer: {
    backgroundColor: colors.screenBackgroundColorLow,
    paddingTop: 10,
    paddingBottom: 6,
  },

  CardContainer: {
    paddingVertical: 12,
    marginVertical: 10,
  },

  LeftText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
  },

  RightText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  },

  TextContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomColor: colors.palette.greyF0,
    borderBottomWidth: 1,
    paddingBottom: 12,
  },

  CardContent: {
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 8,
    width: '100%',
    flexDirection: 'row',
  },

  CashBalanceValue: {
    flex: 1,
    alignItems: 'flex-end',
  } as ViewStyle,

  BalanceText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  MV10: {
    marginVertical: 15
  },

  Flex: {
    flex: 1
  },

  CoinTypeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },

  FlatListContainer: {
    paddingBottom: 8
  },

  ActivityIndicator: {
    marginVertical: 20
  } as ViewStyle,

  BlankView: {
    height: Device.isAndroid ? Device.tabBarHeight : Device.tabBarHeight + 23
  } as ViewStyle,

  ListView: {
    zIndex: 1
  } as ViewStyle
})
