import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      paddingTop: 55
    } as ViewStyle,

    TreasureChestImagePadding: {
      paddingTop: 67
    } as ViewStyle,

    ContainerBackground: {
      backgroundColor: colors.palette.transparent
    } as ViewStyle,

    HandleIndicatorStyle: {
      display: 'none'
    } as ViewStyle,

    Backdrop: {
      width: Device.screenWidth,
      flex: 1,
      justifyContent: 'flex-end'
    } as ViewStyle,

    ContentContainer: {
      backgroundColor: colors.palette.blue67,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      paddingBottom: 34
    } as ViewStyle,

    CarouselStyle: {
      overflow: 'visible'
    },

    ModalContainer: {
      justifyContent: 'flex-end'
    } as ViewStyle,

    HeaderImage: {
      height: (Device.screenWidth * 158) / 362,
      width: Device.screenWidth
    } as ImageStyle,

    HandleBar: {
      height: 3,
      width: 52,
      backgroundColor: colors.palette.white,
      position: 'absolute',
      top: 10,
      alignSelf: 'center',
      borderRadius: 2
    } as ViewStyle,

    DescriptionText: {
      color: colors.palette.grey373,
      fontSize: 12,
      fontFamily: fonts.regular
    } as TextStyle,

    HighlightedText: {
      fontSize: 12,
      fontFamily: fonts.regular,
      color: colors.palette.redA80
    } as TextStyle,

    ButtonBackground: {
      marginHorizontal: 16,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 8,
      padding: 15,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.palette.white
    } as ViewStyle,

    ButtonText: {
      fontSize: 16,
      color: colors.palette.white,
      fontFamily: fonts.medium,
      textAlign: 'center'
    } as TextStyle,

    TargetListContainer: {
      marginHorizontal: 16,
      marginTop: 13
    } as ViewStyle,

    TargetItem: {
      marginVertical: 8,
      marginHorizontal: 16
    },

    TournamentContainer: {
      backgroundColor: colors.palette.purple512,
      borderColor: colors.palette.pinkFFA,
      paddingVertical: 5,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,

    PrizeViewContainer: {
      backgroundColor: colors.palette.black46,
      paddingVertical: 5,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,

    PrizeViewTextContainer: {
      flex: null
    } as TextStyle,

    PrizeViewText: {
      fontFamily: fonts.medium,
      fontSize: 14
    } as TextStyle,

    PrizeText: {
      marginTop: 20,
      fontSize: 16,
      fontFamily: fonts.semibold,
      color: colors.palette.blue67,
      marginBottom: 12
    } as TextStyle,

    ExpiryContainer: {
      backgroundColor: colors.palette.greyE9E,
      paddingVertical: 10,
      marginVertical: 10,
      width: Device.screenWidth,
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,

    ScrollContainer: {
      width: Device.screenWidth - 48,
      paddingHorizontal: 24
    } as ViewStyle,

    PrizeViewImage: {
      height: 24,
      width: 24
    } as ImageStyle,

    ModalBg: {
      width: Device.screenWidth,
      height: 276,
      position: 'absolute'
    },

    ModalHeaderImage: {
      width: 115,
      height: 109
    },

    TreasureChestImage: {
      width: 161,
      height: 107
    },

    TargetIllustrationImage: {
      width: 115,
      height: 109
    },
    ModalHeaderImageContainer: {
      position: 'absolute',
      top: -55,
      alignItems: 'center',
      justifyContent: 'center',
      width: Device.screenWidth
    },
    TreasureChestImageContainer: {
      top: -67
    },

    HeaderContainer: {
      marginTop: 56,
      alignItems: 'center',
      marginBottom: 19
    },

    HeaderTitle: {
      fontFamily: fonts.bold,
      fontSize: 20,
      color: colors.palette.white
    } as TextStyle,

    HeaderSubtitle: {
      fontFamily: fonts.medium,
      fontSize: 12,
      marginTop: 4,
      color: colors.palette.greyE9E
    } as TextStyle,
    PaginationDots: {
      borderColor: colors.palette.white
    } as ViewStyle,
    paginationInActiveDotStyle: {
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.white,
      borderWidth: 0
    }
  })
