import { TOURNEY_DETAILS_SCREENS_PADDING } from '@constants'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const ITEM_HEIGHT = 70

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingTop: TOURNEY_DETAILS_SCREENS_PADDING
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 20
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
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  FirstItemOfRow: {
    width: 60,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  FirstItemOfRowIcon: {
    position: 'absolute'
  },

  TableCircle: {
    backgroundColor: colors.palette.green4E,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: colors.palette.green29,
    height: 28,
    width: 54,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TableNumberText: {
    fontSize: 9,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  SecondItemOfRow: {
    width: 80,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SecondItemOfRowIcon: {
    width: 16,
    height: 16,
    marginRight: 4
  },

  TextPrimary: {
    fontSize: 13,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.medium
  } as TextStyle,

  ThirdItemOfRow: {
    flex: 1,
    paddingLeft: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 0
  } as ViewStyle,

  ThirdItemOfRowIcon: {
    width: 16,
    height: 16,
    marginRight: 6
  },

  ThirdItemOfRowText: {
    fontSize: 13,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.medium
  } as TextStyle,

  Arrow: {
    height: 32,
    paddingTop: 6,
    transform: [{ rotate: '-180deg' }],
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ChipStackBBLabel: {
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.medium
  } as TextStyle,

  Line: {
    marginBottom: 20,
    height: 1,
    backgroundColor: colors.palette.black27,
    opacity: 0.6
  } as ViewStyle,

  ListHeaderContainerStyle: {
    marginTop: 16
  } as ViewStyle,

  HeaderContainer: {
    marginTop: 8,
    borderBottomWidth: 0.5,
    borderTopWidth: 0.5,
    borderColor: colors.palette.black10,
    paddingVertical: 4,
    paddingLeft: 36,
    paddingRight: 16,
    marginBottom: 10,
    backgroundColor: colors.screenBackgroundColorHigh,
    flexDirection: 'row'
  } as ViewStyle,

  HeaderFirstItemOfRow: {
    width: 60,
    justifyContent: 'center'
  } as ViewStyle,

  HeaderSecondItemOfRow: {
    flex: 1,
    paddingLeft: 20,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderThirdItemOfRow: {
    width: 152 + 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  TextCaption: {
    fontSize: 11,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular
  } as TextStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TableImageIconStyle: {
    width: 28,
    height: 28 / (424 / 216)
  },

  SwitchStyle: {
    transform: [{ scale: 0.85 }],
    marginLeft: 4
  } as ViewStyle
})
