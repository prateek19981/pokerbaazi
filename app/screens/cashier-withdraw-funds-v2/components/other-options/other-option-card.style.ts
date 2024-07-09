import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    SmallCardView: {
      marginBottom: 10,
      paddingHorizontal: 10,
      paddingVertical: 16,
      marginHorizontal: 15,
    } as ViewStyle,
    Wrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      alignItems: 'center',
    },
    CenteredRowWithFlex: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      flex: 1,
    } as ViewStyle,
    OtherSectionsIconContainer: {
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.greyF3C : colors.palette.grey9FD,
      marginLeft: 6,
      padding: 10,
      paddingHorizontal: 12,
    },
    ButtonTextContainer: {
      marginLeft: 10,
      flexDirection: 'column',
      flex: 1,
    } as ViewStyle,
    OtherGreyStaticText: {
      color: isDark ? colors.palette.white : colors.palette.blue67,
      fontSize: 14,
      lineHeight: 17,
      fontFamily: fonts.regular,
    } as TextStyle,
    OtherGreySubText: {
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
      fontSize: 10,
      lineHeight: 15,
      fontFamily: fonts.regular,
    } as TextStyle,
    ArrowContainer: {
      width: 18,
      height: 24,
      justifyContent: 'center',
    } as ViewStyle,
    Arrow: {
      borderColor: colors.palette.greyA2,
      borderTopWidth: 0,
      borderRightWidth: 2,
      borderBottomWidth: 2,
      marginRight: 22,
      padding: 5,
      borderLeftWidth: 0,
      transform: [{ rotate: '-45deg' }],
    } as ViewStyle,
  })
