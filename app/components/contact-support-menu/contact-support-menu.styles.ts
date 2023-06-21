import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  SupportButtonContainer: {
    height: 40,
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
    borderWidth: 1.25,
    borderColor: colors.palette.blue04T40,
    paddingHorizontal: 4,
    marginBottom: 15,
    marginRight: 15,
    backgroundColor: colors.palette.white,
    bottom: (Device.isIOS ? Device.insetBottom + 44 : 58),

    shadowColor: colors.palette.blue67,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.39,
    shadowRadius: 8.30,
    elevation: 13,
  } as ViewStyle,

  SupportLabel: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
    textAlign: 'right'
  } as TextStyle,

  CallUsImage: {
    width: 117,
    height: 52
  } as ImageStyle,

  ChatWithUsImage: {
    width: 129,
    height: 52
  } as ImageStyle,

  SupportMenuContainer: {
    backgroundColor: colors.palette.transparent,
    margin: 0,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    paddingBottom: (Device.isIOS ? Device.insetBottom + 44 : 58) + 15,
  } as ViewStyle,

  MenuItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 7.5,
    marginTop: 10,
  } as ViewStyle,

  MenuIcon: {
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    borderWidth: 1.25,
    borderColor: colors.palette.blue04T40,
    marginLeft: 12,
    overflow: 'hidden'
  } as ViewStyle,

  CrossIcon: {
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.grey646,
    borderRadius: 8,
    marginLeft: 12,
    overflow: 'hidden',
  } as TextStyle,

  MenuTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle

})
