import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const makeStyles = () =>
  StyleSheet.create({
    ShadowContainer: {
      bottom: 0,
      borderRadius: 16,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 16,
      height: 'auto',
      width: '100%'
    },
    SlideAnimation: {
      backgroundColor: colors.palette.white,
      opacity: 0.5
    },
    ImageContainer: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 24,
      justifyContent: 'space-between',
      width: '100%'
    },
    ImageBackground: {
      height: 'auto',
      width: '100%',
      maxWidth: Device.screenWidth - 8,
      borderRadius: 16,
      justifyContent: 'center'
    },
    Image: {
      width: 40,
      height: 40,
      flexShrink: 0,
      marginLeft: 4
    },
    Text: {
      fontSize: 14,
      lineHeight: 16,
      fontFamily: fonts.semibold,
      color: colors.palette.blue04,
      marginBottom: 4
    },
    SubText: {
      fontSize: 10,
      lineHeight: 12,
      fontFamily: fonts.regular,
      fontWeight: '400',
      color: colors.palette.grey7C
    },
    InfoIcon: {
      paddingLeft: 8,
      paddingRight: 4,
      alignSelf: 'center',
      flexShrink: 0
    },
    Row: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    Content: {
      flexGrow: 1,
      flexShrink: 1,
      marginLeft: 12,
      marginRight: 4
    }
  })
