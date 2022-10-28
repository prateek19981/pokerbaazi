import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  NoWinningHeaderIcon: {
    width: 48,
    height: 48
  },

  ImageBgContentContainer: {
    flexDirection: 'row',
    padding: 12,
    paddingHorizontal: 8,
    width: '100%',
    alignContent: 'center',
    alignItems: 'center',
  },

  ImageBgImageStyle: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },

  ImageBgImageStyleCash: {
    borderRadius: 8,
  },

  ImageBgStyle: {
    justifyContent: 'center',
    flex: 1,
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
    flex: 1,
    marginHorizontal: 16
  },

  WinningFooterButtonContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  DailyEarningsText: {
    color: colors.palette.blue04,
    fontSize: 13,
    height: 24,
    lineHeight: 24,
    fontWeight: '500',
    marginLeft: 2,
    fontFamily: fonts.regular,
  } as TextStyle,

  DailyEarningsIcon: {
    width: 16,
    height: 11.5
  },

  DailyEarningsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    borderRadius: 4,
    paddingHorizontal: 4,
    backgroundColor: colors.palette.blueDCF
  },

  WinningSubTitleText: {
    fontSize: 11,
    fontWeight: '400',
    lineHeight: 12,
    color: colors.palette.white,
    marginTop: 8,
    marginRight: 2,
    fontFamily: fonts.regular,
  } as TextStyle,

  TitleText: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  TitleTextSub: {
    fontSize: 10,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  SingleTitleText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    fontWeight: '500',
    lineHeight: 17,
    color: colors.palette.white
  } as TextStyle,

  WinningTitleContainer: {
    flex: 1,
    marginHorizontal: 12,
    marginVertical: 2,
    justifyContent: 'center'
  },

  WinningSingleTitleContainer: {
    flex: 1,
    marginHorizontal: 12,
    marginVertical: 2,
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
  },

  WinningHeaderIcon: {
    width: 30,
    height: 30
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
  } as ViewStyle,

  RedirectionContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  RedirectionStyle: {
    marginLeft: 8,
  }

})
