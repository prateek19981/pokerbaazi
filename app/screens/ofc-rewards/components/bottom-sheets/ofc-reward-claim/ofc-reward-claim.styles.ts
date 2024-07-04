import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    InfoModalContainer: {
      justifyContent: 'flex-end',
    } as ViewStyle,
    MainContainer: {
      backgroundColor: colors.palette.white,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    } as ViewStyle,
    Dragger: {
      backgroundColor: colors.palette.black,
      height: 4,
      width: 52,
      alignSelf: 'center',
      marginTop: 8,
      borderRadius: 16,
    } as ViewStyle,
    HeaderContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    } as ViewStyle,
    ContentContainer: {
      flexDirection: 'row',
      paddingVertical: 12,
      justifyContent: 'flex-start',
      marginTop: 16,
      marginBottom: 24,
      marginHorizontal: 60,
      borderColor: colors.palette.greyE9E,
      borderWidth: 1,
      borderRadius: 8
    } as ViewStyle,
    TextContainer: {
      paddingRight: 5,
      justifyContent: 'center',
      paddingLeft: 10,
    } as ViewStyle,
    ClaimableText: {
      fontSize: 12,
      fontFamily: fonts.regular,
      color: colors.palette.grey646,
      marginTop: 4
    } as TextStyle,
    ImageContainer: {} as ViewStyle,
    Icon: {
      width: 48,
      height: 48,
      marginLeft: 12
    } as ImageStyle,
    ButtonWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingBottom: 37,
    } as ViewStyle,

    ButtonLeftContainer: {
      flex: 1,
      height: 48,
      borderRadius: 8,
      marginRight: 8,
    } as ViewStyle,
    ButtonRightContainer: {
      flex: 1,
      height: 48,
      borderRadius: 8,
      marginLeft: 8,
    } as ViewStyle,

    ButtonLeftTitle: {
      fontSize: 16,
      fontFamily: fonts.semibold,
    } as TextStyle,
    ButtonRightTitle: {
      fontSize: 16,
      fontFamily: fonts.semibold,
    } as TextStyle,
    NoteContainer: {
      justifyContent: 'center',
      paddingHorizontal: 16,
      paddingBottom: 12,
    } as ViewStyle,
    NoteTextContainer2: {
      flexDirection: 'row',
      justifyContent: 'center',
      backgroundColor: colors.palette.greyF2,
    } as ViewStyle,
    NoteText: {
      paddingTop: 6.99,
      fontSize: 12,
      color: colors.palette.black212,
      paddingBottom: 6.01,
    } as TextStyle,
    Bold: {
      fontFamily: fonts.bold,
    } as TextStyle,
    AmountText: {
      fontSize: 20,
      fontFamily: fonts.bold,
      color: colors.palette.green0F,
    },
    InfoHeadingTextContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 11,
      paddingBottom: 19,
      paddingHorizontal: 16,
    } as ViewStyle,

    InfoHeadingText: {
      color: colors.palette.black212,
      fontFamily: fonts.medium,
      fontSize: 14,
    } as TextStyle,
    HeadingNoteContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 10,
      paddingBottom: 10,
      paddingHorizontal: 16,
    } as ViewStyle,
    HeadingNoteText: {
      fontSize: 12,
      color: colors.palette.green4E,
      fontFamily: fonts.medium,
      fontStyle: 'italic',
    } as TextStyle,
    BgColorGray: {
      backgroundColor: colors.palette.E9E9E9,
    },
    DarkBg: {
      backgroundColor: colors.palette.blue04,
    },
    LightText: {
      color: colors.palette.white,
    },
    LightBg: {
      backgroundColor: colors.palette.white,
    },
    DarkText: {
      color: colors.palette.blue04,
    },
    MorePaddingTop: {
      marginTop: 30
    },
    NoteTextContainer1: {
      flexDirection: 'row',
      justifyContent: 'center',
      backgroundColor: colors.palette.greyF2,
    },
  })
