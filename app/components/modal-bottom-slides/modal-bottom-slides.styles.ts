import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    ModalContainer: {
      justifyContent: 'flex-end',
    } as ViewStyle,

    Container: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
      borderColor: isDark ? colors.palette.grey373 : colors.palette.whiteO1,
      borderWidth: 1,
      paddingHorizontal: 2,
      paddingVertical: 24,
    } as ViewStyle,

    SlideContainer: {
      width: Device.screenWidth - 4,
    },

    AnimatedSlide: {
      flexDirection: 'row',
    } as ViewStyle,
  })
