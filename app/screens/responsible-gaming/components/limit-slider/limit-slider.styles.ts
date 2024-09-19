import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    SliderContainer: {
      alignItems: 'center',
      marginVertical: 20
    } as ViewStyle,

    SliderActiveBar: { backgroundColor: colors.palette.lightblue },

    SliderContainerStyle: { marginRight: 20, marginLeft: 20 },

    SliderThumbStyle: { resizeMode: 'contain', marginBottom: Device.isIOS ? 0 : 1 },

    SliderLimitView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      marginTop: -5,
      paddingHorizontal: 5
    },

    SliderLimit: {
      fontSize: 12,
      fontFamily: fonts.medium,
      color: colors.palette.gre7A7
    }
  })
