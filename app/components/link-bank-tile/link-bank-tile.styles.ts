import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      paddingHorizontal: 16,
      paddingVertical: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyF3F,
    },
    Flex: {
      flex: 1,
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
    } as ViewStyle,
    FlexDirectionRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    CenteredRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,
    BankIconContainer: {
      borderWidth: 1,
      paddingVertical: 4,
      paddingHorizontal: 6,
      borderRadius: 8,
      borderColor: isDark ? colors.palette.black80 : colors.palette.greyA6A
    },
    BankHeadingContainer: {
      marginLeft: 14
    },
    BankTitle: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      lineHeight: 22,
      fontFamily: fonts.medium
    },
    BankSubTitle: {
      marginRight: 4,
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
      fontSize: 12,
      textAlign: 'center',
    },
    ChangeText: {
      fontSize: 12,
      color: colors.palette.blue100,
      fontFamily: fonts.medium
    } as TextStyle,
    SlideAnimation: {
      width: 15,
      height: '120%',
      overflow: 'hidden',
      backgroundColor: isDark ? colors.palette.black1D1 : colors.palette.whiteT90,
      transform: [{ rotateZ: '-160deg' }, { translateX: 22 }]
    }
  })
