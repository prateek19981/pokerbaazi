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
    width: '30%',
    marginLeft: 16,
  } as ViewStyle,

  SecondItemRowContent: {
    width: '48%',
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
    fontSize: 13,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextHeadline: {
    fontSize: 16,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimaryPercent: {
    marginLeft: 2,
    marginTop: 2,
    fontSize: 10,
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
  } as ViewStyle
})
