import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    GreenProgress: { width: 6, backgroundColor: colors.palette.green0F } as ViewStyle,
    GreyProgressPlaceholder: { width: 6, backgroundColor: colors.palette.greyE5E, flex: 1 } as ViewStyle,
    PBIcon: { alignSelf: 'center', width: 20, height: 20 } as ViewStyle,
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
