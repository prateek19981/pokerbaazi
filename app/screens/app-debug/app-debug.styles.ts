import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const BORDER_RADIUS = 20
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    marginHorizontal: 20,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor
  } as ViewStyle,

  TabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: colors.inverseBlackWhiteColor
  } as ViewStyle,

  SelectedTabContainer: {
    flex: 1,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderColor: colors.inverseBlackWhiteColor,
    paddingVertical: 10
  } as ViewStyle,

  TabContainer: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10
  } as ViewStyle,

  TabLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  SubContainer: {
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor
  },

  Toggle: {
    width: '100%',
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center'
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
    overflow: 'hidden'
  },

  ToggleArrow: {
    top: 2,
    width: 14,
    height: 14,
    borderRadius: 2,
    backgroundColor: colors.palette.lightGrey
  },

  AppVersionLogo: {
    width: 30,
    height: 30
  } as ImageStyle,

  MenuItem: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: isDark ? colors.palette.black2E : colors.palette.greyEB,
    borderTopWidth: 1
  } as ViewStyle,

  TitleContainer: {
    flex: 1,
    justifyContent: 'space-between',
    marginRight: 50,
    marginLeft: 10
  } as ViewStyle,

  MenuItemTitle: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  MenuItemSubTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  MenuItemValue: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  MenuItemIcon: {
    position: 'absolute',
    right: 20,
    fontSize: 16,
    lineHeight: 32,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  AppSessionContainer: {
    position: 'absolute',
    right: 20,
    flexDirection: 'row'
  } as ViewStyle,

  MenuItemInput: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    backgroundColor: colors.screenBackgroundColorLow,
    width: 54,
    textAlign: 'center',
    height: 34,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 4
  } as TextStyle,

  AppSessionSave: {
    backgroundColor: colors.palette.green04,
    width: 60,
    height: 34,
    borderRadius: 8,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AppSessionSaveText: {
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  MenuItemSwitch: {
    position: 'absolute',
    right: 20
  },

  MenuItemHeaderContainer: {
    width: '100%',
    backgroundColor: colors.inverseBlackWhiteColor
  } as ViewStyle,

  MenuItemHeader: {
    fontSize: 15,
    fontFamily: fonts.bold,
    color: colors.inverseWhiteBlackColor,
    marginVertical: 10,
    textAlign: 'center'
  } as TextStyle,

  StatusItem: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 15,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: colors.palette.greyEB,
    borderTopWidth: 1
  } as ViewStyle,

  StatusItemExtra: {
    backgroundColor: colors.palette.blueCFF
  } as ViewStyle,

  StatusTitleContainer: {
    flex: 1
  } as ViewStyle,

  StatusItemTitle: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as ViewStyle,

  StatusItemSubTitle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as ViewStyle,

  StatusText: {
    fontSize: 10,
    fontFamily: fonts.bold
  } as TextStyle,

  Red: {
    color: colors.palette.red
  } as TextStyle,

  Orange: {
    color: colors.palette.orange
  } as TextStyle,

  Green: {
    color: colors.palette.green036
  } as TextStyle

})
