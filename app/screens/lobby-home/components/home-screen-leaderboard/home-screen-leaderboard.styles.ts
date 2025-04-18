import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const CAROUSEL_WIDTH = Device.screenWidth

export const styles = StyleSheet.create({
  BannerContainer: {
    marginTop: 16,
    paddingTop: 20,
    backgroundColor: colors.palette.transparent,
    paddingLeft: 12,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BannerContainerContent: {
    paddingVertical: 20,
    alignItems: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  PaginationContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'center',
    bottom: 18,
    left: 0,
    right: 0
  } as ViewStyle,

  PaginationActiveDot: {
    backgroundColor: colors.palette.blue04,
    height: 10,
    width: 10,
    borderRadius: 10,
    marginHorizontal: 3
  } as ViewStyle,

  PaginationInActiveDot: {
    height: 10,
    width: 10,
    borderRadius: 10,
    marginHorizontal: 3,
    backgroundColor: colors.palette.greyD3D,
    borderColor: colors.palette.transparent,
    borderWidth: 0
  } as ViewStyle
})
