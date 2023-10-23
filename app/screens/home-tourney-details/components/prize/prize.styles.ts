import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const ITEM_WIDTH = Device.screenWidth - 40
export const ITEM_HEIGHT = 62

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 100,
  } as ViewStyle,

  ItemContainer: {
    paddingLeft: 20,
    paddingRight: 20,
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
    paddingHorizontal: 10,
    marginVertical: 6,
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  FistItemRowContent: {
    width: '15%',
    marginLeft: 16,
  } as ViewStyle,

  SecondItemRowContent: {
    width: '50%',
    justifyContent: 'center',
  } as ViewStyle,

  ThirdItemRowContent: {
    width: '40%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginRight: Device.horizontalScale(-16),

  } as ViewStyle,

  EmptyList: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center'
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
    marginLeft: 2,
    marginTop: 2,
    fontSize: 11,
    color: isDark ? colors.palette.whiteA0 : colors.palette.grey47,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextMinion: {
    fontSize: 10,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextCaptionRank: {
    fontSize: 14,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextCaptionPrize: {
    fontSize: 14,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
    marginLeft: Device.horizontalScale(48),
  } as TextStyle,

  IconLarge: {
    width: 24,
    height: 24,
  } as ImageStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6,
  } as ImageStyle,

  TicketIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6,
    transform: [{ rotate: '100deg' }]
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
    marginBottom: 8,
    paddingHorizontal: 18,
  } as ViewStyle,

  HeaderRankTextContainer: {
    flex: 1,
  } as ViewStyle,

  HeaderPrizeTextContainer: {
    flex: 1,
    alignContent: 'flex-start',
  },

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
