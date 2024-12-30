import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    InfoModalContainer: {
      justifyContent: 'flex-end'
    } as ViewStyle,
    Container: {
      // flex: 1,
      backgroundColor: colors.palette.white,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      borderColor: colors.palette.whiteO1,
      borderWidth: 1,
      paddingVertical: 16
    } as ViewStyle,

    HeadingContainer: {
      paddingBottom: 16,
      flexDirection: 'row',
      alignItems: 'center',
      borderBottomColor: colors.palette.greyE9E,
      borderBottomWidth: 1,
      marginBottom: 20,
      marginHorizontal: 16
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

    ArrowIcon: {
      width: 52,
      height: 52,
      marginRight: 12
    } as ImageStyle,

    ButtonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 18,
      marginHorizontal: 16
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
      marginBottom: 20,
      marginHorizontal: 16
    },

    CarouselItemContainer: {
      marginHorizontal: 16,
      width: Device.screenWidth * 0.9
    },

    FeaturedCarouselContainer: {
      // flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,

    OverflowVisible: {
      overflow: 'visible',
    },

    FeaturedOffersContainer: {
      paddingBottom: 20
    } as ViewStyle,
  })
