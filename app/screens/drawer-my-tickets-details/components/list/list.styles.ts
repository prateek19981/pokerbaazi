import { StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors, isDark) => StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: 0,
  } as ViewStyle,

  EmptyListComponent: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth,
    position: 'absolute'
  } as ViewStyle,

  HeaderListComponent: {
    paddingTop: 25,
    paddingBottom: 11,
    marginLeft: 16,
    fontSize: 14,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black
  } as ViewStyle
})
