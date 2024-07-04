import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: { marginVertical: 12, marginHorizontal: 16, paddingTop: 30 } as ViewStyle,
    VerticalProgressParentContainer: { position: 'absolute', alignItems: 'center' } as ViewStyle,
    VerticalProgressContainer: { alignItems: 'center', height: 58 } as ViewStyle,
    StartText: { fontSize: 10, color: colors.palette.green0F, fontFamily: fonts.semibold } as TextStyle,
    CircularProgress: { top: 1, height: 14, width: 14, backgroundColor: colors.palette.green0F, borderRadius: 8 } as ViewStyle,
    ProgressBlock: { marginTop: 26 } as ViewStyle,
    GreenProgress: { width: 6, backgroundColor: colors.palette.green0F } as ViewStyle,
    GreyProgress: { width: 6, backgroundColor: colors.palette.greyE5E, height: 30.7 } as ViewStyle,
    GreyProgressPlaceholder: { width: 6, backgroundColor: colors.palette.greyE5E, flex: 1 } as ViewStyle,
    PBIcon: { alignSelf: 'center', width: 20, height: 20 } as ViewStyle,
    StartContainer: { position: 'absolute', left: 10, alignItems: 'center', top: 8, height: 64 } as ViewStyle,
    FillStyle: { width: 6, backgroundColor: colors.palette.greyE5E } as ViewStyle,
    VerticalProgressSubContainer: { alignItems: 'center', top: 10 } as ViewStyle,
    VerticalProgress: { position: 'absolute', height: 110, alignItems: 'center', width: 20 } as ViewStyle,
    ProgressLine: { height: '100%', marginTop: 8 } as ViewStyle,
    PBCoinContainer: {
      top: -10,
      position: 'absolute',
      width: 20,
    },
    Arrow: { width: 16, height: 16, zIndex: 2 },
    ArrowContainer: { position: 'absolute' },
    DefaultProgress: { height: 2, width: 6, backgroundColor: colors.palette.green0F },
  })
