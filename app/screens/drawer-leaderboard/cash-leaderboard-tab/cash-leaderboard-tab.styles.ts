import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,
  FlatListContainer: {
    flex: 1,
  } as ViewStyle,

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
    color: isDark ? colors.palette.white : colors.palette.black00,
  },

  SubText: {
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey777,
    marginBottom: 15,
  },

  ValueText: {
    fontFamily: fonts.medium,
    fontSize: 20,
    marginLeft: 5,
    includeFontPadding: false,
    color: isDark ? colors.palette.white : colors.palette.black00,
  } as TextStyle,

  CashValueContainer: {
    flexDirection: 'row',
    height: 32,
    marginTop: 14,
    alignItems: 'center',
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.greyF5,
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
    color: colors.palette.white,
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
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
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

  StickyFooterContainer: {
    position: 'absolute',
    right: 12,
    height: 36,
    bottom: 25 + Device.insetBottom / 2,
    borderRadius: 100,
    backgroundColor: colors.palette.blue00,
    paddingHorizontal: 6,
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.palette.blue2F,

    shadowColor: colors.palette.blue2F,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 4.5,
  } as ViewStyle,

  StickyFooterText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 4,
  } as TextStyle,

  IconBack: {
    height: 16,
    width: 16,
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,
})
