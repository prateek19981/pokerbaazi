import { StyleSheet } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      flex: 1,
      backgroundColor: colors.palette.white
    },
    HeaderIcon: {
      height: 24,
      width: 24
    },
    StickyHeader: {
      backgroundColor: colors.palette.white,
      paddingTop: 24,
      paddingBottom: 16,
      paddingHorizontal: 16
    },
    HeaderText: {
      fontFamily: fonts.semibold,
      fontSize: 16,
      color: colors.palette.black
    },
    ListContentContainer: {
      paddingBottom: 180
    },
    StickyFooter: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: colors.palette.white,
      padding: 16,
      paddingBottom: 32,
      zIndex: 10,
      shadowColor: colors.palette.shadowColor,
      ...(Device.isIOS
        ? {
          shadowOffset: {
            width: 0,
            height: -2
          },
          shadowOpacity: 0.15,
          shadowRadius: 8
        }
        : {
          elevation: 30
        })
    },
    HeadingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16
    },
    WarningImage: {
      width: 32,
      height: 32,
      marginRight: 12
    },
    FooterWarningText: {
      color: colors.palette.grey313,
      fontSize: 12,
      fontFamily: fonts.regular,
      flex: 1
    },
    FooterButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    CancelButton: {
      height: 48,
      flex: 1,
      backgroundColor: colors.palette.white,
      padding: 12,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
      borderColor: colors.palette.blue04,
      borderWidth: 1
    },
    CancelText: {
      color: colors.palette.blue04,
      fontFamily: fonts.medium,
      fontSize: 16
    },
    ProceedButton: {
      height: 48,
      flex: 1,
      backgroundColor: colors.palette.blue04,
      borderRadius: 8,
      marginLeft: 8,
      padding: 12,
      justifyContent: 'center',
      alignItems: 'center'
    },
    ProceedText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 16
    }
  })