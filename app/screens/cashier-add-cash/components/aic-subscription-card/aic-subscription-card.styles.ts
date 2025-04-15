import { createStyleSheet, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors, isDark) => ({
  AicContainer: {
    margin: 8,
    paddingHorizontal: 12,
    paddingVertical: 16,
    borderRadius: 8,
    backgroundColor: colors.palette.whiteFBF
  },
  RowInBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,
  MarginBottom: {
    marginBottom: 16
  },
  LinesBg: {
    width: 300,
    height: 150,
    position: 'absolute',
    bottom: 0,
    right: 0
  },
  AicLogoContainer: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    borderWidth: 0.4,
    borderColor: colors.palette.goldD8,
    flexDirection: 'row'
  },
  AicIcon: {
    width: 12,
    height: 14,
    marginRight: 4
  },
  AicText: {
    color: colors.palette.goldAE,
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.bold
  } as TextStyle,
  AicAmountText: {
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.semibold
  } as TextStyle,
  PrimaryText: {
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.semibold
  },

  ValidDateText: {
    color: colors.palette.grey909,
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.medium
  } as TextStyle,
  WalletContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 16,
    marginTop: 8
  } as ViewStyle,
}))
