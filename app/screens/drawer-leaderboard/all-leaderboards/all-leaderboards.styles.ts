import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.black24,
  } as ViewStyle,
  HeaderContainer: {
    backgroundColor: colors.palette.black24,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey31,
    marginBottom: 10,
  },

  FlatListContainer: {
    flex: 1,
  } as ViewStyle,

  ItemContainer: {
    marginBottom: 10
  },

  CardContainer: {
    paddingTop: 16,
    paddingHorizontal: 0,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  CashItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  InfoBlock: {
    height: 96,
    marginLeft: 16,
    justifyContent: 'space-between',
    // width calculation -> margin of card and width of main image container
    width: Device.screenWidth - 168,
  },

  Heading: {
    fontSize: 18,
    fontFamily: fonts.medium,
    // color: colors.palette.white,
  },

  SubText: {
    fontSize: 10,
    // color: colors.palette.whiteEA,
    marginBottom: 15,
  },

  ValueText: {
    fontFamily: fonts.medium,
    fontSize: 20,
    marginLeft: 5,
    includeFontPadding: false,
    // color: colors.palette.white
  } as TextStyle,

  CashValueContainer: {
    flexDirection: 'row',
    height: 32,
    marginTop: 14,
    alignItems: 'center',
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
    backgroundColor: colors.palette.black27,
  } as ViewStyle,

  ActiveTextContainer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 10,
    width: 120,
    flexDirection: 'row',
    justifyContent: 'space-around',
    height: 32,
    alignItems: 'center',
    backgroundColor: colors.palette.blue67,
  } as ViewStyle,

  ActiveText: {
    fontSize: 14,
    // color: colors.palette.white,
  } as TextStyle,

  Arrow: {
    borderColor: colors.palette.white,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
  } as TextStyle,

  ArrowWrapper: {
    justifyContent: 'center',
  } as ViewStyle,

  ArrowPosition: {
    top: 2,
    bottom: 5,
    left: 5,
    right: 5,
  },

  PromotionIcon: {
    width: 80,
    height: 96,
    marginLeft: 5,
  },

  Row: { flexDirection: 'row' },

  SmallCup: { height: 19, width: 19 },

  CalendarImage: { width: 12, height: 14, marginLeft: 16, marginRight: 10 },

  Date: {
    fontSize: 11,
    color: colors.palette.whiteEA,
  },

  CompleteBoardContainer: {
    marginTop: 15,
    backgroundColor: colors.palette.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 10,
    paddingBottom: 12
  } as ViewStyle,

  DailyWinningWidgetContainer: {
    marginTop: 15
  } as ViewStyle,

  CashIcon: {
    height: 17,
    width: 17,
    marginRight: 4
  } as ImageStyle,

  TextContainer: {
    flex: 1,
    marginLeft: 10
  } as ViewStyle,

  LinkText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.blue67,
    textAlign: 'center',
  } as TextStyle,

  AmountWrapper: {
    height: 25,
    backgroundColor: colors.palette.yellowFD5,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    flexDirection: 'row'
  } as ViewStyle,

  TitleText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.greyD4D,
    paddingBottom: 5
  } as TextStyle,

  DescriptionText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.grey70,
  } as TextStyle,
})
