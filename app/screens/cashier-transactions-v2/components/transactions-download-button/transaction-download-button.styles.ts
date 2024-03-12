import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  SupportButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 46,
    padding: 12,
    marginBottom: 15,
    marginRight: 15,
    backgroundColor: colors.palette.blue67,
    position: 'absolute',
    bottom: (Device.isIOS ? Device.insetBottom + 44 : 58),
    right: 8,

    shadowColor: colors.palette.black15,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.39,
    shadowRadius: 8.30,
    elevation: 13,
  } as ViewStyle,

  SupportLabel: {
    fontSize: 16,
    color: colors.palette.white
  } as TextStyle,

  SupportMenuContainer: {
    backgroundColor: colors.palette.transparent,
    margin: 0,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    paddingBottom: (Device.isIOS ? Device.insetBottom + 44 : 58) + 15,
  } as ViewStyle

})
