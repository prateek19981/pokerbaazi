import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const makeStyles = () =>
  StyleSheet.create({
    ShadowContainer: {
      height: 82,
      marginHorizontal: 16,
      backgroundColor: colors.cardViewBackgroundColor,
      borderRadius: 16,
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 16
    },
    ImageContainer: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 6,
      paddingVertical: 14,
      justifyContent: 'space-between',
      width: '100%'
    },
    ImageBackground: {
      height: 82,
      width: '100%',
      maxWidth: Device.screenWidth - 32,
      borderRadius: 16,
      justifyContent: 'center'
    },
    Image: {
      width: 70,
      height: 70,
      flexShrink: 0,
      marginLeft: 4
    },
    Text: {
      fontSize: 16,
      lineHeight: 24,
      fontFamily: fonts.semibold,
      color: colors.palette.blue67
    },
    TitleText: {
      fontSize: 16,
      fontFamily: fonts.medium,
      lineHeight: 24,
      color: colors.palette.blue67,
      marginLeft: 4
    },
    SubText: {
      fontSize: 12,
      lineHeight: 16,
      fontFamily: fonts.medium,
      color: colors.palette.black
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
    },
    NewTagContainer: {
      height: 16,
      zIndex: 1,
      position: 'absolute',
      top: -8,
      left: 16,
      backgroundColor: colors.palette.redC1,
      paddingHorizontal: 4,
      borderRadius: 4,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    NewTagText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 10
    }
  })
