import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 20,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  } as ViewStyle,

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
    borderRadius: 8,
  },

  ImageBgStyle: {
    height: 72,
    width: '100%',
    overflow: 'hidden',
    borderRadius: 8
  },

  ImageBigBgStyle: {
    height: 86,
    overflow: 'hidden',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8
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

  WinningTileFooter: {
    flexDirection: 'row',
    backgroundColor: colors.palette.blue04,
    height: 32,
    borderBottomLeftRadius: 8,
    borderBottomEndRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },

  NoWinningPlayEarnText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 16.8
  },

  WinningFooterButtonContainer: {
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%'
  },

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
    width: 80,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 13,
    borderRadius: 4,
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
    fontFamily: fonts.medium,
    color: colors.palette.white
  },

  WinningTitleContainer: {
    marginLeft: 16,
    flex: 1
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
  },

  NoWinningTitleContainer: {
    marginLeft: 12,
    marginRight: 28,
    marginVertical: 10
  },

  NoWinningContainerView: {
    width: '100%'
  },

  WinningDateContainer: {
    backgroundColor: colors.palette.purpleE4,
    borderRadius: 4,
    padding: 4,
    paddingEnd: 30,
    alignSelf: 'flex-start'
  } as ViewStyle,

  WinningHeaderText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
  } as TextStyle,

  WinningHeaderDate: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.blue67,
  } as TextStyle,

  MyWinningsText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    opacity: 0.7
  } as TextStyle,

  MyWinningDetailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  MoneyImage: {
    width: 16,
    height: 16
  },

  MyWinnings: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 4
  } as TextStyle,

  WinningViewContainer: {
    width: '100%'
  } as ViewStyle,

  MyWinningContainer: {
    flexDirection: 'row',
    marginTop: 10
  }as ViewStyle,

  WinningItemContainer: {
    flex: 1
  }as ViewStyle,

  ActionButtonText: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    marginRight: 10,
  } as TextStyle
})
