import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  FlatListContainer: {
    flex: 1,
  } as ViewStyle,

  StickyFooterContainer: {
    position: 'absolute',
    right: 12,
    height: 36,
    bottom: 25 + Device.insetBottom / 2,
    borderRadius: 100,
    backgroundColor: colors.palette.blue00,
    paddingHorizontal: 6,
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.palette.blue2F,

    shadowColor: colors.palette.blue2F,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 4.5,
  } as ViewStyle,

  StickyFooterText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 4,
  } as TextStyle,

  IconBack: {
    height: 16,
    width: 16,
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

})
