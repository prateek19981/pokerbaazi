import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({

    StepperParentContainer: { marginVertical: 10, marginHorizontal: 20, borderWidth: 1, borderRadius: 8, borderColor: colors.palette.blue67 } as ViewStyle,
    ProcessedTextContainer: { flexDirection: 'row', backgroundColor: colors.palette.orange242, paddingVertical: 11, justifyContent: 'center', alignItems: 'center' } as ViewStyle,
    ProcessedText: { lineHeight: 18, letterSpacing: 0.021, fontSize: 14, fontFamily: fonts.regular, color: colors.palette.grey373 } as TextStyle,
    ProcessedDateText: { lineHeight: 18, letterSpacing: 0.021, fontSize: 14, fontFamily: fonts.semibold, color: colors.palette.redF27 } as TextStyle,
    StepperContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginHorizontal: 40,
      marginTop: 14,
      alignContent: 'flex-start',
    } as ViewStyle,
    CheckContainer: { flex: 1 / 5, alignItems: 'center' } as ViewStyle,
    StatusLine: { height: 2, backgroundColor: colors.palette.green0F, flex: 5 / 5, top: 10 } as ViewStyle,
    StatusContainer: {
      marginTop: 8,
      marginBottom: 14,
      marginHorizontal: 14,
      flexDirection: 'row',
      justifyContent: 'space-between'
    } as ViewStyle,
    StatusText: { fontSize: 12, color: colors.palette.green0F, fontFamily: fonts.medium, letterSpacing: 0.018, width: 80, textAlign: 'center' } as TextStyle,

  })
