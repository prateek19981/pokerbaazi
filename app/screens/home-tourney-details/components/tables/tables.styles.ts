import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const ITEM_HEIGHT = 70

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 20,
  } as ViewStyle,

  ItemContainer: {
   marginHorizontal: 16
  } as ViewStyle,

  ItemContentContainer: {
    paddingHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    marginBottom: 16,
    padding: 20,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  FirstItemOfRow: {
    width: 40,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FirstItemOfRowIcon: {
    position: 'absolute',
  },

  TableImageStyle: {
    width: 40,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  FirstItemOfRowText: {
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  SecondItemOfRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 20,
  } as ViewStyle,

  SecondItemOfRowIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  },

  TextPrimary: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey4F,
    fontFamily: fonts.regular,
  } as TextStyle,

  ThirdItemOfRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 0,
  } as ViewStyle,

  ThirdItemOfRowIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
  },

  ThirdItemOfRowText: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  Line: {
    marginBottom: 20,
    height: 1,
    backgroundColor: colors.palette.black27,
    opacity: 0.6,
  } as ViewStyle,

  ListHeaderContainerStyle: {
    marginTop: 16,
  } as ViewStyle,

  HeaderContainer: {
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 20,
  } as ViewStyle,

  HeaderRowContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  } as ViewStyle,

  HeaderFirstItemOfRow: {
    flex: 1,
  } as ViewStyle,

  HeaderSecondItemOfRow: {
    flex: 1,
  } as ViewStyle,

  HeaderThirdItemOfRow: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  TextCaption: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TableImageIconStyle: {
    height: 19,
    width: 38,
  },
})
