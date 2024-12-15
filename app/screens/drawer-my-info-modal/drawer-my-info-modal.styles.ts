import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const AVATAR_BASE_RADIUS = 80
export const SHIMMER_COLORS = [colors.palette.yellow08, colors.palette.white, colors.palette.yellow08]
const AVATAR_BG_ADJUSTMENT = 50

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    ShuffledBadgeTriangleContainer: {
      alignSelf: 'center',
      position: 'absolute',
      backgroundColor: colors.palette.grey744,
      transform: [{ rotate: '45deg' }],
      bottom: -7,
      height: 14,
      width: 14
    },
    ShuffledBadgeFloatingInfo: {
      shadowOffset: { height: 0, width: 0},
      shadowColor: colors.palette.black00,
      shadowOpacity: 0.3,
      shadowRadius: 16,
      elevation: 14,
      position: 'absolute',
      alignSelf: 'center',
      top: 5,
      paddingVertical: 5,
      paddingHorizontal: 8,
      backgroundColor: colors.palette.grey744,
      borderRadius: 8
    },
    ShuffledBadgeInfoTextStyle: {
      color: colors.palette.gold6F,
      fontFamily: fonts.semibold,
      fontSize: 12
    },
    ShuffledText: {
      fontSize: 10,
      color: colors.palette.black212,
      fontFamily: fonts.medium
    },
    ShuffledContainer: {
      height: 18,
      width: 80,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      bottom: 0,
      zIndex: 10
    },
    ShineBlack: {
      color: colors.palette.black212
    },
    ShineGold: {
      color: colors.palette.yellow72
    },
    ShimmerStyle: {
      position: 'absolute',
      height: 18,
      width: 80,
      borderRadius: 8
    },
    Container: {
      flex: 1,
      backgroundColor: colors.screenBackgroundColorHigh,
      alignItems: 'center'
    } as ViewStyle,

    BlurView: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      backgroundColor: colors.palette.black50
    } as ViewStyle,

    BlurViewAndroid: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      backgroundColor: colors.palette.blackT85
    } as ViewStyle,

    SelectedAvatarBG: {
      width: Device.screenWidth,
      height: Device.screenHeight + AVATAR_BG_ADJUSTMENT,
      top: -AVATAR_BG_ADJUSTMENT,
      position: 'absolute'
    } as ImageStyle,

    SelectedAvatarExternalBG: {
      width: Device.screenWidth,
      height: Device.screenHeight,
      position: 'absolute'
    } as ImageStyle,

    HeaderContainer: {
      backgroundColor: colors.palette.blackT30
    } as ViewStyle,

    IconContainer: {
      paddingBottom: 10,
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center'
    } as ViewStyle,

    Icon: {
      width: AVATAR_BASE_RADIUS,
      height: AVATAR_BASE_RADIUS,
      justifyContent: 'center',
      alignItems: 'center',
      margin: 8,
      borderRadius: AVATAR_BASE_RADIUS / 2,
      overflow: 'hidden'
    } as ViewStyle,

    AvatarContainer: {
      marginLeft: 12,
      marginRight: 12,
      marginVertical: 12
    } as ViewStyle,

    AvatarImage: {
      width: AVATAR_BASE_RADIUS,
      height: AVATAR_BASE_RADIUS
    } as ImageStyle,

    Overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: colors.palette.black35,
      borderColor: isDark ? colors.palette.green04 : colors.palette.green22,
      borderWidth: 6,
      zIndex: 1,
      opacity: 1,
      borderRadius: AVATAR_BASE_RADIUS / 2,
      justifyContent: 'center',
      alignItems: 'center',
      alignContent: 'center'
    } as ViewStyle,

    OverlayView: {
      backgroundColor: isDark ? colors.palette.green04 : colors.palette.green22,
      zIndex: 1,
      opacity: 1,
      borderBottomLeftRadius: AVATAR_BASE_RADIUS / 2,
      borderBottomRightRadius: AVATAR_BASE_RADIUS / 2,
      position: 'absolute',
      height: 20,
      width: AVATAR_BASE_RADIUS,
      left: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      alignContent: 'center'
    } as ViewStyle,

    TickIcon: {
      position: 'absolute',
      zIndex: 2,
      color: colors.palette.white
    } as ImageStyle,

    Footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: Device.screenWidth,
      paddingBottom: Device.insetBottom || 14,
      alignItems: 'center'
    } as ViewStyle,

    ButtonContainer: {
      width: 200,
      height: 50,
      borderRadius: 12,
      marginTop: 14,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: isDark ? colors.palette.green04 : colors.palette.blue04
    } as ViewStyle,

    DisabledButtonContainer: {
      backgroundColor: isDark ? colors.palette.grey41 : colors.palette.grey989,
      opacity: 0.6
    } as ViewStyle,

    ButtonText: {
      fontSize: 16,
      lineHeight: 20,
      fontFamily: fonts.regular,
      color: colors.palette.white
    } as TextStyle,

    DisabledButtonText: {
      color: colors.palette.gray5e
    } as TextStyle,

    SelectedAvatar: {
      width: 150,
      height: 150,
      marginTop: 20,
      marginBottom: 10,
      overflow: 'hidden',
      borderRadius: 75
    } as ImageStyle,

    CarouselStyle: {
      width: Device.screenWidth,
      flex: 1
    } as ViewStyle,

    ListContainer: {
      paddingBottom: (Device.insetBottom || 14) + 50
    } as ViewStyle,

    FbLogo: {
      height: 24,
      width: 24
    } as ImageStyle,

    FbLabel: {
      fontSize: 14,
      marginLeft: 12,
      color: colors.palette.white,
      fontFamily: fonts.regular
    } as TextStyle,

    FbTapContainer: {
      backgroundColor: colors.palette.black1a1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.palette.greyFF3,
      paddingHorizontal: 25,
      borderRadius: 8,
      paddingVertical: 12
    } as ViewStyle,

    Line: {
      width: '100%',
      height: 1,
      backgroundColor: colors.palette.black212,
      opacity: 0.57
    } as ViewStyle,

    FbBlock: {
      height: 160,
      width: '100%'
    } as ViewStyle,

    FbBlockPadding16: {
      padding: 16,
      flex: 1,
      width: '100%'
    } as ViewStyle,

    FbBlockPadding32: {
      paddingHorizontal: 32,
      marginBottom: 10,
      width: '100%'
    } as ViewStyle,

    FbImageContainer: {
      backgroundColor: colors.palette.black1a1,
      flex: 1,
      flexDirection: 'row',
      alignItems: 'flex-start',
      padding: 16,
      borderRadius: 16,
      borderColor: colors.palette.blue04
    } as ViewStyle,

    FbImageIcon: {
      width: AVATAR_BASE_RADIUS,
      height: AVATAR_BASE_RADIUS,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: AVATAR_BASE_RADIUS / 2,
      overflow: 'hidden',
      marginRight: 10
    } as ViewStyle,

    LabelContainer: {
      flex: 1
    } as ViewStyle,

    ProfileLabel: {
      color: colors.palette.greyD3D,
      fontFamily: fonts.regular,
      fontSize: 16,
      lineHeight: 16,
      marginTop: 4,
      marginBottom: 8
    } as TextStyle,

    SyncIcon: {
      height: 24,
      width: 24
    } as ImageStyle,

    DeleteIcon: {
      height: 24,
      width: 24
    } as ImageStyle,

    SyncTapContainer: {
      flexDirection: 'row',
      alignSelf: 'center',
      backgroundColor: colors.palette.blueF23,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.palette.grey262,
      borderRadius: 16,
      paddingVertical: 4,
      paddingHorizontal: 8
    } as ViewStyle,

    SyncLabel: {
      marginLeft: 5,
      color: colors.palette.greyD3D,
      fontFamily: fonts.regular,
      fontSize: 16
    } as TextStyle,

    DeleteIconContainer: {
      backgroundColor: colors.palette.black262,
      justifyContent: 'center',
      alignItems: 'center',
      height: 24,
      width: 24,
      borderRadius: 4
    } as ViewStyle,

    DisableOverlay: {
      position: 'absolute',
      top: -1,
      bottom: -1,
      right: -1,
      left: -1,
      backgroundColor: colors.palette.grey262,
      opacity: 0.5,
      borderRadius: 16
    } as ViewStyle,

    LimitedEditionView: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      paddingVertical: 4,
      paddingHorizontal: 8,
      borderRadius: 100,
      backgroundColor: colors.palette.blackH24
    } as ViewStyle,

    LimitedEditionText: {
      fontSize: 11,
      marginLeft: 2,
      fontFamily: fonts.medium,
      color: colors.palette.yellow72
    } as TextStyle,

    ExpiryDateText: {
      fontSize: 11,
      fontFamily: fonts.medium,
      color: colors.palette.redD5
    } as TextStyle
  })
