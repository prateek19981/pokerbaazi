import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  Content: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyEB,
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
    color: colors.palette.black,
  } as ViewStyle,

  NeedHelpContainer: {
    position: 'absolute',
    right: 32,
    bottom: 10,
    height: 36,
    width: 92,
    borderRadius: 4,
    backgroundColor: colors.palette.blue06,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // zIndex: 100,
    // flex: 1
  } as ViewStyle,

  NeedHelp: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
    // zIndex: 100,
    // flex: 1
  } as ViewStyle,

  LabelNeedHelp: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 8,
  } as ViewStyle,
})
