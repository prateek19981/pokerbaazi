import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: { marginVertical: 12, marginHorizontal: 16, paddingTop: 30 } as ViewStyle,
  VerticalProgressParentContainer: { position: 'absolute', alignItems: 'center' } as ViewStyle,
  VerticalProgressContainer: { alignItems: 'center', height: 58 } as ViewStyle,
  StartText: { fontSize: 10, color: colors.palette.green0F, fontFamily: fonts.semibold } as TextStyle,
  CircularProgress: { marginBottom: 2, top: 1, height: 14, width: 14, backgroundColor: colors.palette.green0F, borderRadius: 8 } as ViewStyle,
  ProgressBlock: { marginTop: 26, } as ViewStyle,
  GreenProgress: { width: 4, backgroundColor: colors.palette.green0F } as ViewStyle,
  GreyProgress: { width: 4, backgroundColor: colors.palette.greyE5E } as ViewStyle,
  GreyProgressPlaceholder: { width: 4, backgroundColor: colors.palette.greyE5E, flex: 1 } as ViewStyle,
  PBIcon: { alignSelf: 'center', width: 18, height: 18 } as ViewStyle,
  StartContainer: { position: 'absolute', left: 10, alignItems: 'center', top: 8, height: 64 }as ViewStyle,
  FillStyle: { width: 4, backgroundColor: colors.palette.greyE5E, flex: 1, }as ViewStyle,
  VerticalProgressSubContainer: { alignItems: 'center', top: 10 }as ViewStyle,
  VerticalProgress: { position: 'absolute', height: 110, alignItems: 'center', width: 20 }as ViewStyle,
  ProgressLine: { height: '100%', marginTop: 8 }as ViewStyle,
  PBCoinContainer: {
    top: -10,
    position: 'absolute',
    width: 18,
  }
})
