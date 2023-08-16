import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  WithdrawLoaderContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    justifyContent: 'flex-start',
    alignItems: 'center',
    alignContent: 'flex-start',
  } as ViewStyle,

  LoadingContainer: {
    justifyContent: 'flex-start',
    marginLeft: 40,
    marginTop: 40,
    flexDirection: 'row',
    width: Device.screenWidth,
  } as ViewStyle,

  LoadingTextContainer: {
    marginLeft: 24,
  } as ViewStyle,

  LoadingText: {
    fontSize: 22,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.blue04,
    marginBottom: 15,
    textAlign: 'left'
  } as TextStyle,

  LoadingSubText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.blue04,
    textAlign: 'left'
  } as TextStyle,

  ButtonContainer: {
    position: 'absolute',
    bottom: Device.insetBottom || 14,
    flexDirection: 'row'
  } as ViewStyle,

  Button: {
    marginHorizontal: 10,
    width: 160,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  BackToHomeButton: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
  },

  TransactionsButton: {
    backgroundColor: colors.palette.green04,
  },

  ButtonText: {
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  BackToHomeText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
  },

  TransactionText: {
    color: colors.palette.white
  } as TextStyle,

})
