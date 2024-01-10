import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  NoWinningHeaderIcon: {
    width: 48,
    height: 48
  },

  ImageBgContentContainer: {
    flexDirection: 'row',
    padding: 12,
    width: '100%'
  },

  ImageBgImageStyle: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },

  ImageBgStyle: {
    height: 72,
  },

  TileFooter: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    height: 32,
    borderBottomLeftRadius: 8,
    borderBottomEndRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },

  NoWinningPlayEarnText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontFamily: fonts.regular,
    marginEnd: 5
  },

  Container: {
    marginHorizontal: 16,
    marginTop: 16
  },

  WinningFooterButtonContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  DailyEarningsText: {
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 24,
    fontWeight: '500',
    marginLeft: 3.5
  },

  DailyEarningsIcon: {
    width: 27,
    height: 19.5
  },

  DailyEarningsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    borderRadius: 4,
    paddingHorizontal: 8,
    backgroundColor: colors.palette.blueDCF
  },

  WinningSubTitleText: {
    fontSize: 10,
    fontWeight: '400',
    lineHeight: 12,
    color: colors.palette.white,
    marginTop: 8,
  },

  TitleText: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 19.2,
    color: colors.palette.white
  },

  WinningTitleContainer: {
    flex: 1,
    marginHorizontal: 12,
    marginVertical: 2
  },

  WinningHeaderIcon: {
    width: 56,
    height: 54
  },

  NoWinningSubTitleText: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    color: colors.palette.white,
    marginTop: 8
  },

  NoWinningTitleContainer: {
    marginLeft: 12,
    marginRight: 28,
    marginVertical: 2
  },

  Divider: {
    height: '100%',
    borderRightWidth: 1,
    borderColor: colors.palette.blue04,
  } as ViewStyle

})
