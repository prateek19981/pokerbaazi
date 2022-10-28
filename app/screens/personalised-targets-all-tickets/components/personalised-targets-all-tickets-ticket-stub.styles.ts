import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    TicketStubContainer: {
      borderRadius: 10,
      marginBottom: 16,
      overflow: 'hidden',
    },
    TicketStub: {
      height: 88,
      flexDirection: 'row',
      alignItems: 'center',
    },
    TextContainer: {
      width: 200,
      marginLeft: 18,
      flex: 1.8,
    },
    TicketText: {
      fontFamily: fonts.medium,
      color: colors.palette.white,
      fontSize: 16,
      textTransform: 'uppercase',
      lineHeight: 16,
      letterSpacing: 0.4,
    },
    DottedDivider: {
      height: 68,
      width: 5,
      marginVertical: 5,
    },
    DateTimeContainer: {
      flex: 1,
      paddingRight: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    DateText: {
      fontFamily: fonts.regular,
      color: colors.palette.greyA6A,
      fontSize: 12,
      lineHeight: 14,
      marginTop: 4,
    },
  })
