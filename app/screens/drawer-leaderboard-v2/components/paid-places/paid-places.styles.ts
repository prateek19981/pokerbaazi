import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  PaidPlacesContainer: {
    height: 17,
    borderWidth: 1,
    borderRadius: 15 / 2,
    borderColor: colors.palette.yellowE8,
    justifyContent: 'center',
    paddingRight: 5,
  } as ViewStyle,
  RuppeeContainer: {
    height: 17,
    width: 17,
    borderRadius: 8.5,
    borderWidth: 1,
    position: 'absolute',
    left: -1,
    top: -1,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: colors.palette.yellowE8,
    paddingTop: 2,
  } as ViewStyle,
  PaidPlacesInnerContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingLeft: 16,
  } as ViewStyle,
  Ruppee: {
    fontSize: 12 * Device.tableScale,
    color: colors.palette.green0F,
    lineHeight: 13,
  } as TextStyle,
  PaidPlaceText: {
    fontSize: 12 * Device.tableScale,
    color: colors.palette.greyF9C,
    marginLeft: 2,
    lineHeight: 14 * Device.tableScale,
  } as TextStyle,
  PaidPlacesIcon: {
    fontSize: 10,
    marginHorizontal: 4,
    color: colors.palette.yellowE8,
  } as ImageStyle,
})
