import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FlexGap: {
    flex: 1,
  },
  BreakupItemTitle: {
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 14,
  },
  BreakupItemActualRate: {
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    fontSize: 14,
    textDecorationLine: 'line-through',
    marginRight: 6,
  },
  BreakupItemRate: {
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 14,
    marginRight: 6,
  },
  BreakupItemIsFree: {
    fontFamily: fonts.medium,
    color: colors.palette.green0F,
    fontSize: 14,
    marginRight: 5
  },
  BreakupItemContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  ModalIcon: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1,
  } as ViewStyle,
  ModalInfoContainer: {
    marginTop: 38,
    backgroundColor: isDark ? colors.palette.black1C : colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16,
  } as ViewStyle,

  ModalInfoInnerContainer: {
    marginTop: 50,
    marginBottom: 30,
    marginHorizontal: 24,
    minHeight: Device.verticalScale(100),
    justifyContent: 'space-between',
  } as ViewStyle,
  ModalHeading: {
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black272,
    fontSize: 18,
    lineHeight: 21,
    textAlign: 'center',
    marginBottom: 4,
  } as TextStyle,
  ModalSubHeading: {
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey909,
    fontSize: 10,
    textAlign: 'center',
  } as TextStyle,
  ModalDescription: {
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 20,
  } as TextStyle,
  LineGap: {
    height: 1,
    width: '100%',
    backgroundColor: isDark ? colors.palette.white1A : colors.palette.grey19,
    marginVertical: 12,
  },

  ModalFD: {
    flexDirection: 'row',
  },
  OkButtonContainer: {
    marginTop: 24,
    height: 41,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  OkText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,
})
