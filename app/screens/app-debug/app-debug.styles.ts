import { ImageStyle, StyleSheet, TextStyle } from 'react-native'
import { fonts } from '@theme'

const BORDER_RADIUS = 20
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    marginHorizontal: 20,
    borderRadius: BORDER_RADIUS,
  },

  TabsContainer: {
    flexDirection: 'row',
  },

  SelectedTabContainer: {
    flex: 1,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderColor: colors.inverseBlackWhiteColor,
  },

  TabContainer: {
    flex: 1,
    alignItems: 'center',
  },

  SubContainer: {
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor,
  },

  Toggle: {
    width: '100%',
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  ToggleLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.palette.lightGrey,
    marginHorizontal: 5
  },

  ToggleText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.lightGrey,
    marginRight: 5
  },

  ToggleArrowWrap: {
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
    paddingHorizontal: 20,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: isDark ? colors.palette.black2E : colors.palette.greyEB,
    borderTopWidth: 1,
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
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  MenuItemSwitch: {
    position: 'absolute',
    right: 20,
  },

})
