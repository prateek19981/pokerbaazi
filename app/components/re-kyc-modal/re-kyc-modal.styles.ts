import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const makeStyles = (gracePeriod: boolean) =>
  StyleSheet.create({
    InfoModalContainer: {
      justifyContent: 'flex-end'
    } as ViewStyle,
    MainContainer: {
      backgroundColor: colors.palette.white,
      paddingHorizontal: 16,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16
    },
    HeaderContainer: {
      alignItems: 'center',
      marginTop: 24,
      flexDirection: 'row',
      paddingBottom: 20,
      borderBottomWidth: 1,
      borderColor: colors.palette.black008,
      marginBottom: 20
    },
    HeaderText: {
      fontSize: 18,
      lineHeight: 24,
      fontFamily: fonts.semibold
    },
    PointsContainer: {
      marginBottom: 20,
      marginTop: 16,
      backgroundColor: colors.palette.grey4FA,
      padding: 16,
      borderRadius: 6
    },
    icon: {
      width: 40,
      height: 40,
      marginRight: 11
    },
    ButtonContainer: { paddingVertical: 12, backgroundColor: colors.palette.blue04, borderRadius: 8, marginBottom: 34 },
    ButtonText: { fontSize: 16, lineHeight: 19, color: colors.palette.white },
    SubHeading: {
      fontSize: 14,
      lineHeight: 17,
      fontFamily: fonts.semibold,
      color: colors.palette.black212,
      paddingBottom: 4
    },
    Info: {
      fontSize: 12,
      lineHeight: 15,
      color: colors.palette.gre7A7
    },
    Name: {
      paddingBottom: 6,
      textTransform: 'capitalize'
    },
    Time: {
      fontSize: 12,
      lineHeight: 16,
      fontFamily: fonts.semibold,
      color: gracePeriod ? colors.palette.redF27 : colors.palette.redD5,
      borderRadius: 8
    },
    UpdateText: {
      fontSize: 12,
      lineHeight: 15,
      color: colors.palette.gre7A7,
      fontFamily: fonts.semibold,
      paddingTop: 4
    },
    TimerContainer: {
      flexDirection: 'row',
      marginTop: 4,
      borderRadius: 8,
      borderWidth: 1,
      flex: 0,
      padding: 2,
      backgroundColor: gracePeriod ? colors.palette.orangeFEF : colors.palette.redFFF,
      borderColor: gracePeriod ? colors.palette.orange251 : colors.palette.red251
    },
    HeaderTextContainer: {
      alignItems: 'flex-start'
    },
    RedText: {
      color: colors.palette.redD5
    },
    Clock: {
      width: 14,
      height: 14,
      marginBottom: 1
    }
  })
