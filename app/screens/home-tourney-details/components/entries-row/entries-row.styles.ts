import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { ITEM_WIDTH } from '../prize/prize.styles'

export const ITEM_HEIGHT = 62

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: 'center',
    marginVertical: 6,
    marginHorizontal: 16,
    height: ITEM_HEIGHT,
  } as ViewStyle,

  CardContainerFadeout: {
    opacity: 0.8
  } as ViewStyle,

  Badge: {
    position: 'absolute',
    width: 8,
    height: ITEM_HEIGHT,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    top: 0,
    left: 0,
    backgroundColor: colors.palette.green11B,
  } as ViewStyle,

  BustedBadge: {
    backgroundColor: colors.palette.redE85,
  } as ViewStyle,

  CardContainerBusted: {
    opacity: 0.8
  } as ViewStyle,

  FistItemRowContent: {
    width: '10%',
    // borderWidth: 1,
    // borderColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  SecondItemRowContent: {
    width: '55%',
    // borderWidth: 1,
    // borderColor: 'red',
    alignItems: 'flex-start',
    justifyContent: 'center',
  } as ViewStyle,

  ThirdItemRowContent: {
    width: '10%',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ThirdItemRowContentHitSlop: {
    top: 14,
    left: 14,
    bottom: 14,
    right: 14,
  },

  FourthItemRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '25%',
    paddingLeft: 10,
    // borderWidth: 1,
    // borderColor: 'red',
  } as ViewStyle,

  FourthItemRowContentMoreWidth: {
    width: '35%',
    paddingLeft: 10,
  } as ViewStyle,

  TableImageStyle: {
    width: 50,
    height: 25,
    marginRight: 20,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  IconBack: {
    height: 20,
    width: 20,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    transform: [{ rotate: '180deg' }],
  } as ViewStyle,

  TextParagraph: {
    fontSize: 14,
    lineHeight: 20,
    color: isDark ? colors.palette.whiteEA : colors.palette.black,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimary: {
    fontSize: 14,
    lineHeight: 20,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    lineHeight: 20,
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

  GamesChipIconStyle: {
    width: 16,
    height: 16,
    marginRight: 4,
  } as ImageStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6,
  } as ImageStyle,

  ListFooterContainer: {
    position: 'absolute',
    bottom: 0,
    marginHorizontal: 20,
    right: 0,
    left: 0,
    borderRadius: 12,
    height: ITEM_HEIGHT,
    width: ITEM_WIDTH,
    paddingVertical: 0,
    paddingHorizontal: 0,
  } as ViewStyle,

  LinearGradientContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: Device.screenWidth - 40,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 16,
  } as ViewStyle,

  LinearGradientText: {
    fontSize: 15,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  BustedText: {
    fontSize: 14,
    color: colors.palette.redE85,
    fontFamily: fonts.medium,
  } as TextStyle,
})
