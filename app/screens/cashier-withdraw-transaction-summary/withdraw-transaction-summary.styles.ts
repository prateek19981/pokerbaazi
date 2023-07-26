import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    SupportMailText: {
      color: colors.palette.blue67,
      fontFamily: fonts.medium,
    } as TextStyle,

    PopUpContent: {
      paddingHorizontal: 15,
      paddingBottom: 2,
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 10,
    } as ViewStyle,

    LeftTextStatus: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
    } as TextStyle,

    BoldText: {
      color: isDark ? colors.palette.white : colors.palette.black00,
      fontFamily: fonts.medium
    } as TextStyle,

    DeductionSubtitle: {
      color: isDark ? colors.palette.white : colors.palette.black00,
      // fontFamily: fonts.medium
    } as TextStyle,

    DetailsView: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', paddingBottom: 20 },
    PopUpRightContent: { width: '95%', paddingTop: 2 },
    TableView: {
      paddingTop: 15,
    },

    DeductionScrollView: {
      maxHeight: 0.6 * Device.screenHeight
    },

    PopUpRowView: { flexDirection: 'row' },
    PopUpFirstColumnBoxView: {
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.grey,
      width: '50%',
      borderWidth: 0.5,
      padding: 5,
    },
    PopUpFirstColumnText: {
      color: colors.palette.black,
      alignSelf: 'center',
      fontSize: 10,
      lineHeight: 15,
      fontFamily: fonts.medium,
    },
    PopUpSecondColumn: {
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.grey,
      width: '50%',
      borderWidth: 0.5,
      padding: 5,
    },
    PopUpSecondColumnText: {
      color: colors.palette.black,
      alignSelf: 'center',
      fontSize: 10,
      lineHeight: 15,
    },
    PopUpFirstColumnHeader: {
      backgroundColor: colors.palette.green22,
      width: '50%',
      borderTopLeftRadius: 4,
      padding: 5,
    },
    PopUpSecondColumnHeader: {
      backgroundColor: colors.palette.redC5,
      width: '50%',
      borderTopRightRadius: 4,
      padding: 5,
    },
    PopUpHeaderText: {
      color: colors.palette.white,
      fontSize: 10,
      fontFamily: fonts.medium,
      alignSelf: 'center',
    },
  })
