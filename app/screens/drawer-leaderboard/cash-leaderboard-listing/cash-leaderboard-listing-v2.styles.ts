import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      flexGrow: 1,
      backgroundColor: colors.palette.black24,
    } as ViewStyle,
    HeaderContainer: {
      backgroundColor: colors.palette.black24,
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.grey31,
      marginBottom: 10,
    },
    FilterContainer: {
      marginTop: 20,
      marginBottom: 5,
    } as ViewStyle,

    FilterContainerBanners: {
      marginTop: 0,
    } as ViewStyle,

    FlatListContainer: {
      flex: 1,
      paddingTop: 16,
    } as ViewStyle,

    CompleteBoardContainer: {
      height: 55,
      marginTop: 15,
      backgroundColor: colors.palette.white,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 15,
    } as ViewStyle,

    FlagIcon: {
      height: 24,
      width: 24,
    } as ImageStyle,

    TextContainer: {
      flex: 1,
      marginLeft: 15,
    } as ViewStyle,

    LinkText: {
      fontFamily: fonts.medium,
      fontSize: 12,
      color: colors.palette.blue67,
      textAlign: 'center',
    } as TextStyle,

    TitleText: {
      fontFamily: fonts.medium,
      fontSize: 12,
      color: colors.palette.greyD4D,
    } as TextStyle,

    DescriptionText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: colors.palette.grey70,
    } as TextStyle,
    Promotion: {
      marginRight: 10,
    },
  })
