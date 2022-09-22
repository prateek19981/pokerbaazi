import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 100,
  } as ViewStyle,

  ItemContainer: {
    paddingHorizontal: 20,
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 6,
    paddingVertical: 20,
    paddingHorizontal: 14,
    justifyContent: 'center',
    marginVertical: 6,
    marginHorizontal: 16,
  } as ViewStyle,

  GamesChipIconStyle: {
    width: 16,
    height: 16,
    marginRight: 10,
  } as ImageStyle,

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

  FistItemRowContent: {
    width: 40,
    alignItems: 'center',
  } as ViewStyle,

  SecondItemRowContent: {
    flex: 1,
  } as ViewStyle,

  ThirdItemRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  HeaderContainer: {
    padding: 20,
  } as ViewStyle,

  HeaderContentContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  } as ViewStyle,

  RankContainer: {
    flex: 1,
  } as ViewStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  ChipsContainer: {
    flex: 1,
    alignItems: 'flex-end',
  } as ViewStyle,

  TextCaption: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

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

  LinearGradientFistItemRowContent: {
    width: 40,
    alignItems: 'center',
  } as ViewStyle,

  LinearGradientText: {
    fontSize: 15,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,
})
