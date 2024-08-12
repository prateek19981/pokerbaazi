import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingTop: 10,
    paddingBottom: 100,
  } as ViewStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    lineHeight: 20,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  HeaderContainer: {
    marginTop: 8,
    borderBottomWidth: 0.5,
    borderTopWidth: 0.5,
    borderColor: colors.palette.black10,
    paddingVertical: 4,
    paddingLeft: 31,
    paddingRight: 31,
    marginBottom: 10,
    backgroundColor: colors.screenBackgroundColorHigh,
    flexDirection: 'row',
  } as ViewStyle,

  HeaderFirstItemOfRow: {
    width: 44,
    alignItems: 'flex-start',
    justifyContent: 'center',
  } as ViewStyle,

  HeaderSecondItemOfRow: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
  } as ViewStyle,

  HeaderThirdItemOfRow: {
    width: 140,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  } as ViewStyle,

  HeaderThirdItemOfRowFinished: {
    width: 90,
    paddingVertical: 8,
    paddingRight: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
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

  ErrorlottieTopMargin: {
    justifyContent: 'center',
    marginTop: 100
  } as ViewStyle,

  NoPlayerImageStyle: {
    height: 172,
    width: 172
  },

  SwitchStyle: {
    transform: [{ scale: 0.85 }],
    marginLeft: 4
  } as ViewStyle,
})
