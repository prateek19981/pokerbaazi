import { ImageStyle, PixelRatio, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const screenWidth = Device.screenWidth
const screenHeight = Device.screenHeight

export const widthPercentageToDP = (widthPercentAndroid, widthPercentIos) => {
  if (Device.isAndroid) {
    return PixelRatio.roundToNearestPixel((screenWidth * widthPercentAndroid) / 100)
  }
  return PixelRatio.roundToNearestPixel((screenWidth * widthPercentIos) / 100)
}

export const heightPercentageToDP = (heightPercentAndroid, heightPercentIos) => {
  if (Device.isAndroid) {
    return PixelRatio.roundToNearestPixel((screenHeight * heightPercentAndroid) / 100)
  }
  return PixelRatio.roundToNearestPixel((screenHeight * heightPercentIos) / 100)
}

export const ITEM_WIDTH = screenWidth - 40
export const ITEM_HEIGHT = heightPercentageToDP(9, 9)

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: ITEM_HEIGHT,
  } as ViewStyle,

  ItemContainer: {
    paddingLeft: 20,
    paddingRight: 20,
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
    marginBottom: 20,
    paddingVertical: 20,
    paddingHorizontal: 10,
  } as ViewStyle,

  FistItemRowContent: {
    width: 40,
    alignItems: 'center',
  } as ViewStyle,

  SecondItemRowContent: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  ThirdItemRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  TextPrimary: {
    fontSize: 15,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextHeadline: {
    fontSize: 16,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimaryBlack: {
    fontSize: 15,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimaryPercent: {
    marginLeft: 4,
    fontSize: 13,
    color: isDark ? colors.palette.whiteA0 : colors.palette.grey47,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextMinion: {
    fontSize: 10,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextCaption: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  IconLarge: {
    width: 24,
    height: 24,
  } as ImageStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 4,
  } as ImageStyle,

  HeaderContainer: {
    paddingHorizontal: 20,
  } as ViewStyle,

  HeaderFirstContentContainer: {
    padding: 20,
  } as ViewStyle,

  IconHeaderStyle: {
    marginLeft: -5,
    marginRight: 5,
    height: 19,
    width: 19,
  },

  HeaderRankAndPrizeContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    paddingHorizontal: 20,
  } as ViewStyle,

  HeaderRankTextContainer: {
    flex: 1,
  } as ViewStyle,

  HeaderPrizeTextContainer: {
    flex: 1,
    alignItems: 'flex-end',
  } as ViewStyle,

  PrizePoolContainer: {
    flex: 1,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  RowContainerCentered: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  ContainerCentered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  HeaderSecondContentContainer: {
    padding: 20,
  } as ViewStyle,

  ListFooterContainer: {
    position: 'absolute',
    bottom: 10,
    paddingHorizontal: 20,
    right: 0,
    left: 0,
  } as ViewStyle,

  LinearGradientContainer: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 0,
    bottom: 0,
    width: Device.screenWidth - 40,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
    paddingVertical: 20,
    paddingHorizontal: 14,
  } as ViewStyle,

  LinearGradientContentContainer: {
    flexDirection: 'row',
    paddingRight: 20,
    paddingLeft: 40,
  } as ViewStyle,

  LinearGradientText: {
    fontSize: 15,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  LinearGradientPercent: {
    fontSize: 12,
    marginLeft: 4,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  DealDone: {
    justifyContent: 'center',
    marginRight: 10
  } as ViewStyle,

  TooltipContainer: {
    borderRadius: 6,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 3.45,
    zIndex: 3,
    padding: 5
  } as ViewStyle,

  TooltipText: {
    fontSize: 10,
    textAlign: 'center',
    fontFamily: fonts.regular,
    lineHeight: 15,
    color: colors.palette.grey3B
  } as TextStyle
})
