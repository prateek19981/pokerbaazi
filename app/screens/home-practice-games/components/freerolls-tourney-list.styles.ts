import { Device } from '@baazi-games/rn-utils-device'
import { StyleSheet, ViewStyle } from 'react-native'

export const FILTERS_CONTAINER_HEIGHT = 104
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1
  } as ViewStyle,

  FiltersContainer: {
    overflow: 'hidden',
    position: 'absolute',
    zIndex: 1,
    height: FILTERS_CONTAINER_HEIGHT
  } as ViewStyle,

  FiltersAnimatedContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    width: Device.screenWidth,
    zIndex: 1
  } as ViewStyle

})
