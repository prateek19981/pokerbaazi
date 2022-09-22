import { ImageStyle, StyleSheet, TextStyle } from 'react-native'
import { fonts, palette } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'
import { BORDER_RADIUS } from '../../app-settings/app-settings-main/app-settings-main.styles'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    width: '100%',
    margin: 10,
    marginTop: 20,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor,
    shadowColor: Device.isAndroid ? colors.palette.black35 : colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: BORDER_RADIUS,
    elevation: 14,
  },

  Toggle: {
    width: '100%',
    height: 51,
    marginTop: 10,
  },

  ToggleLine: {
    position: 'absolute',
    top: 26,
    right: 0,
    left: '62%',
    height: 1,
    backgroundColor: colors.palette.lightGrey,
  },

  ToggleText: {
    position: 'absolute',
    top: 18,
    right: 0,
    left: 32,
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.lightGrey,
  },

  ToggleArrowWrap: {
    position: 'absolute',
    top: 22,
    left: 4,
    width: 14,
    height: 7,
    overflow: 'hidden',
  },

  ToggleArrow: {
    top: 2,
    width: 14,
    height: 14,
    borderRadius: 2,
    backgroundColor: colors.palette.lightGrey,
  },

  AppVersionLogo: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  } as ImageStyle,

  MenuItem: {
    flex: 1,
    position: 'relative',
    width: '100%',
    // marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: isDark ? colors.palette.black2E : colors.palette.greyEB,
    borderBottomWidth: 1,
  },

  MenuItemText: {
    marginLeft: 8,
    fontSize: 14,
    lineHeight: 32,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  MenuItemIcon: {
    position: 'absolute',
    right: 20,
    fontSize: 16,
    lineHeight: 32,
    color: palette.black,
  } as TextStyle,

  MenuItemSwitch: {
    position: 'absolute',
    right: 20,
  },

})
