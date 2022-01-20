import { StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
    borderBottomWidth: 1,
  } as ViewStyle,

  Content: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.palette.greyFC : colors.palette.greyEB,
    marginLeft: 22,
    paddingVertical: 18,
    paddingRight: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  LabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  Label: {
    fontSize: 14,
    fontFamily: fonts.regular,
    paddingLeft: 17,
    color: colors.inverseBlackWhiteColor,
  } as ViewStyle,

  NeedHelpContainer: {
    position: 'absolute',
    right: 32,
    bottom: 80,
    height: 36,
    width: 92,
    borderRadius: 4,
    backgroundColor: colors.palette.blue06,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  NeedHelp: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LabelNeedHelp: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 8,
  } as ViewStyle,

  ListFooter: {
    height: 150
  }
})
