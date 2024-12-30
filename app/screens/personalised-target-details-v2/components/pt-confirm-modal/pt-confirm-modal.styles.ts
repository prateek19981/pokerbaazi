import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any): StyleSheet.NamedStyles<ObjectType> =>
  StyleSheet.create({
    InfoModalContainer: {
      justifyContent: 'flex-end'
    } as ViewStyle,
    Container: {
      // flex: 1,
      backgroundColor: colors.palette.white,
      paddingHorizontal: 16,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      borderColor: colors.palette.whiteO1,
      borderWidth: 1,
      paddingVertical: 24
    } as ViewStyle,

    HeadingContainer: {
      paddingBottom: 24,
      flexDirection: 'row',
      alignItems: 'center',
      borderBottomColor: colors.palette.greyE9E,
      borderBottomWidth: 1,
      marginBottom: 20
    },

    Heading: {
      fontSize: 18,
      color: colors.palette.black212,
      fontFamily: fonts.semibold
    },

    CancelButton: {
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.blue04,
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      height: 48,
      borderRadius: 8,
      marginRight: 16,
      flex: 1
    } as ViewStyle,

    ConfirmButton: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'center',
      alignItems: 'center',
      height: 48,
      borderRadius: 8,
      flex: 1
    } as ViewStyle,

    CancelButtonText: {
      color: colors.palette.blue04,
      fontSize: 16,
      fontFamily: fonts.medium
    } as TextStyle,

    ConfirmButtonText: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium
    } as TextStyle,

    BodyText: {
      color: colors.palette.greyFC,
      fontSize: 12,
      fontFamily: fonts.medium
    } as TextStyle,

    WarningImage: {
      width: 40,
      height: 40,
      marginRight: 16
    } as ImageStyle,
    LimitChange: {
      marginBottom: 20,
      padding: 12,
      backgroundColor: colors.palette.blueF4,
      borderRadius: 8
    },

    LimitChangeTitle: {
      fontSize: 12,
      lineHeight: 16,
      fontFamily: fonts.bold,
      marginBottom: 8,
      color: colors.palette.blue04
    },

    LimitChangeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    },

    MarginTop4: {
      marginTop: 4
    },

    OldLimitText: {
      fontSize: 16,
      lineHeight: 20,
      color: colors.palette.black212
    },

    NewLimitText: {
      fontSize: 16,
      lineHeight: 20,
      fontFamily: fonts.bold,
      color: colors.palette.black212
    },

    LimitArrowIcon: {
      width: 60,
      height: 20
    },

    LimitChangeSubTitle: {
      fontSize: 10,
      lineHeight: 16,
      fontFamily: fonts.semibold,
      color: colors.palette.black212,
      paddingTop: 4
    },
    FlexRow: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    Coin: {
      width: 20,
      height: 20,
      marginRight: 4
    },
    Hand: {
      width: 20,
      height: 24,
      marginRight: 4
    },
    InfoText: {
      fontSize: 12,
      lineHeight: 15,
      color: colors.palette.greyFC,
      marginBottom: 20
    }
  })
