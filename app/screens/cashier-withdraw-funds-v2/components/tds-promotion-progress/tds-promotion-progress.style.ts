import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  MainContainer: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.blueF3,
    marginHorizontal: 16,
    marginBottom: 28,
    overflow: 'hidden'
  } as ViewStyle,
  RowCenterBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  WithdrawCount: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: 2
  } as ViewStyle,
  WithdrawCountUsed: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.palette.black008,
    marginHorizontal: 2
  } as ViewStyle,
  TdsLogo: {
    width: 64,
    height: 64
  } as ImageStyle,
  HeaderPrimaryText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.bold,
    color: colors.palette.blue04
  } as TextStyle,
  HeaderSecondaryText: {
    paddingTop: 4,
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.black212
  } as TextStyle,
  ValidText: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey909
  } as TextStyle,
  WithdrawLeftText: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.black00,
    marginLeft: 6
  } as TextStyle,
  InfoIcon: {
    marginLeft: 4
  },
  HeaderTitleContainer: {
    width: '60%'
  },
  Container: {
    marginBottom: 16,
    overflow: 'visible'
  },
  ProgressBarContainer: {
    height: 14,
    backgroundColor: colors.palette.black008,
    borderRadius: 16,
    overflow: 'visible',
    justifyContent: 'center'
  },
  ProgressBar: {
    height: '100%',
    backgroundColor: colors.palette.blue04,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16
  },

  CircleContainer: {
    position: 'absolute',
    marginLeft: -8
  } as ViewStyle,

  Circle: {
    width: 14,
    height: 14,
    borderWidth: 0.8,
    borderRadius: 7,
    borderColor: colors.palette.whiteC0C,
    backgroundColor: colors.palette.white,
    zIndex: 5
  } as ViewStyle,
  BgImage: {
    width: 264,
    height: 150,
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: -1
  } as ImageStyle,
  AmountText: {
    flex: 1,
    textAlign: 'right',
    marginTop: 8,
    marginBottom: 8,
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.black00,
    lineHeight: 17
  } as TextStyle,
  BlueAmountText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontFamily: fonts.semibold
  }
}))
