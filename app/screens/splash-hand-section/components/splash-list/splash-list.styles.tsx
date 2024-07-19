import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { FILTERS_CONTAINER_HEIGHT } from '../../../splash-hand-section/splash-hand-section.styles'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    position: 'absolute',
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingHorizontal: 20,
    paddingTop: FILTERS_CONTAINER_HEIGHT
  } as ViewStyle,

  Header: {
    height: FILTERS_CONTAINER_HEIGHT,
  } as ViewStyle,

  Footer: {
    height: 150,
  } as ViewStyle

})
