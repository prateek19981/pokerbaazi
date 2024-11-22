import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any, moreThan10Days: boolean) =>
  StyleSheet.create({
    RightIcon: {
      transform: [{ rotate: '90deg' }]
    },
    ReKycContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.palette.redFFF,
      paddingVertical: 2,
      paddingHorizontal: 16
    },
    ReKycStrip: {
      flex: 1,
      flexDirection: 'row',
      paddingVertical: 12,
      alignItems: 'center'
    },
    ReKycHeading: { fontSize: 12, lineHeight: 15, fontFamily: fonts.medium, marginHorizontal: 8 },
    ReKycText: {
      fontSize: 10,
      fontFamily: fonts.semibold,
      color: colors.palette.gre7A7
    },
    WarningIcon: {
      width: 24,
      height: 24
    },
    OrangeBackground: {
      backgroundColor: colors.palette.orangeFEF
    },
    TimerContainer: {
      flexDirection: 'row',
      borderRadius: 4,
      flex: 0,
      paddingVertical: 2,
      paddingHorizontal: 8,
      backgroundColor: moreThan10Days ? colors.palette.orange012 : colors.palette.red012
    },
    Time: {
      fontSize: 10,
      lineHeight: 16,
      fontFamily: fonts.semibold,
      color: moreThan10Days ? colors.palette.redF27 : colors.palette.redD5,
      borderRadius: 8
    },
    ReKycTime: {
      fontSize: 10,
      color: colors.palette.gre7A7
    }
  })
