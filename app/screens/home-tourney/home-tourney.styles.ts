import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'
import { TAB_BAR_TOURNEY_DETAILS_HEIGHT } from '@navigation'

export const FILTERS_CONTAINER_HEIGHT = 104

export const makeStyles = (colors: Colors): ReturnType<typeof StyleSheet.create> =>
  StyleSheet.create({
    TitleContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center'
    },
    Container: {
      backgroundColor: colors.screenBackgroundColorLow,
      flex: 1,
      height: '100%',
      padding: 0
    } as ViewStyle,

    FiltersListParentContainer: {
      flex: 1
    } as ViewStyle,

    FiltersContainer: {
      overflow: 'hidden',
      position: 'absolute',
      zIndex: 1,
      height: FILTERS_CONTAINER_HEIGHT,
      top: TAB_BAR_TOURNEY_DETAILS_HEIGHT
    } as ViewStyle,

    FiltersContainerFinished: {
      top: 0
    } as ViewStyle,

    FiltersAnimatedContainer: {
      backgroundColor: colors.screenBackgroundColorHigh,
      width: Device.screenWidth,
      zIndex: 1
    } as ViewStyle,

    BannersAnimatedContainer: {
      backgroundColor: colors.screenBackgroundColorHigh,
      width: Device.screenWidth
    } as ViewStyle,

    DropDownContainer: {
      backgroundColor: colors.inverseWhiteBlackColor,
      shadowColor: colors.palette.shadowColor,
      shadowOffset: {
        width: 0,
        height: 2
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 4.5
    } as ViewStyle,
    Flex: {
      flex: 1
    } as ViewStyle,
    ModalPosition: {
      top: 60,
      zIndex: 1000,
      justifyContent: 'flex-start'
    } as ViewStyle,
    ContentContainer: {
      flex: 1,
      justifyContent: 'space-between'
    } as ViewStyle,

    Wrapper: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'flex-end',
      paddingHorizontal: 10
    } as ViewStyle,

    IconStyle: {
      height: 32,
      width: 32,
      marginHorizontal: 8,
      justifyContent: 'center',
      alignItems: 'center'
    } as ImageStyle,

    DefaultIconStyle: {
      backgroundColor: colors.palette.redAE,
      paddingLeft: 10
    } as ImageStyle,

    TwoIconHeaderContainerStyle: {
      flexDirection: 'row',
      width: 60,
      justifyContent: 'space-evenly'
    } as ViewStyle,

    HeaderContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 5
    } as ViewStyle,

    ActionsContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: -8
    } as ViewStyle,

    BackButton: {
      height: 32,
      width: 32,
      justifyContent: 'center',
      alignItems: 'center'
    } as ImageStyle,

    TitleText: {
      fontSize: 16,
      color: colors.palette.white,
      paddingLeft: 4,
      fontFamily: fonts.regular
    } as TextStyle,

    Triangle: {
      borderWidth: 6,
      width: 10,
      marginLeft: 190,
      borderTopColor: colors.palette.transparent,
      borderRightColor: colors.palette.transparent,
      borderBottomColor: colors.palette.white,
      borderLeftColor: colors.palette.transparent
    } as ViewStyle,

    DropDownParentView: {
      width: 168,
      alignSelf: 'flex-end',
      backgroundColor: colors.palette.white,
      borderRadius: 4,
      zIndex: 10000
    } as ViewStyle,

    DropDownChildView: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      paddingHorizontal: 25,
      paddingVertical: 12,
      alignItems: 'center'
    } as ViewStyle,

    DropDownText: {
      fontSize: 12,
      marginLeft: 10,
      fontFamily: fonts.regular,
      color: colors.inverseBlackWhiteColor
    } as TextStyle,

    DropDownIcon: {
      justifyContent: 'flex-start'
    },

    HeaderTextTriangle: {
      marginTop: 6,
      marginLeft: 3,
      borderWidth: 5,
      borderLeftColor: colors.palette.transparent,
      borderRightColor: colors.palette.transparent,
      borderBottomColor: colors.palette.transparent,
      borderTopColor: colors.palette.white
    } as TextStyle,

    NavigationTextNormal: {
      fontFamily: fonts.regular,
      fontSize: 16,
      color: colors.palette.white,
      marginVertical: 20,
      textAlign: 'center'
    } as TextStyle,

    NavigationTextHighlighted: {
      fontFamily: fonts.medium,
      fontSize: 20,
      color: colors.palette.white,
      marginVertical: 20
    } as TextStyle,

    BlurStyle: {
      position: 'absolute',
      top: -30,
      left: -30,
      bottom: 0,
      right: 0
    } as ViewStyle,

    CrossIconStyle: {
      bottom: 40,
      position: 'absolute',
      alignSelf: 'center'
    },

    FlatListView: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 370
    } as ViewStyle,

    FlatListItem: {
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1
    } as ViewStyle,

    DropDownParentTourneyDetailView: {
      alignSelf: 'flex-end',
      backgroundColor: colors.palette.white,
      borderRadius: 4,
      justifyContent: 'center',
      marginTop: 6
    } as ViewStyle,

    TriangleTourneyDetailView: {
      position: 'absolute',
      top: -8,
      right: 8,
      borderWidth: 8,
      borderTopColor: colors.palette.transparent,
      borderRightColor: colors.palette.transparent,
      borderBottomColor: colors.palette.white,
      borderLeftColor: colors.palette.transparent
    } as ViewStyle,

    TourneyDetailText: {
      color: colors.palette.grey4F,
      lineHeight: 14,
      fontSize: 12,
      fontFamily: fonts.regular,
      marginHorizontal: 10,
      textAlign: 'center'
    } as TextStyle,

    TableRoundButton: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 32,
      width: 24
    },

    IconWallet: {
      marginRight: 20,
      marginLeft: 18
    },

    IconMore: {
      marginLeft: 0,
      marginTop: -2
    },

    DropDownContentContainer: {
      justifyContent: 'flex-start',
      paddingVertical: 12
    } as ViewStyle,

    DropDownItem: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      paddingHorizontal: 15,
      paddingVertical: 12
    } as ViewStyle,

    IconStyleDropDown: {
      color: colors.inverseBlackWhiteColor
    },

    HeaderRightComponentContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center'
    } as ViewStyle,

    TabImage: {
      width: 20,
      height: 20
    } as ImageStyle,

    TabView: {
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,

    FinishedTitleStyle: {
      fontSize: 14
    } as TextStyle,

    FlashListContainerStyle: {
      paddingTop: FILTERS_CONTAINER_HEIGHT
    } as ViewStyle,

    ShimmerPlaceholderContainer: {
      position: 'absolute',
      backgroundColor: colors.screenBackgroundColorHigh,
      paddingHorizontal: 20,
      paddingTop: FILTERS_CONTAINER_HEIGHT
    } as ViewStyle,

    ShimmerPlaceholderContainerSng: {
      paddingTop: 0
    } as ViewStyle,

    ShimmerPlaceholder: {
      width: Device.screenWidth - 40,
      borderRadius: 16,
      marginVertical: 8
    } as ViewStyle,

    ListContainer: {
      flex: 1,
      marginTop: 0,
      paddingTop: FILTERS_CONTAINER_HEIGHT,
      backgroundColor: colors.screenBackgroundColorHigh
    } as ViewStyle,

    ContentIcon: {
      marginLeft: 16
    },

    ContentValue: {
      marginLeft: 8,
      fontSize: 13,
      fontFamily: fonts.regular,
      color: colors.tournamentSectionHeaderTextColor
    } as TextStyle,

    Content: {
      flexDirection: 'row',
      marginTop: 8,
      height: 30,
      alignItems: 'center',
      justifyContent: 'flex-start',
      marginBottom: 8
    } as ViewStyle,

    FinishedContainer: {
      borderWidth: 1,
      borderRadius: 8,
      borderColor: colors.palette.greyC1C1,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      height: 40,
      marginTop: 12,
      marginBottom: 200,
      paddingHorizontal: 20
    } as ViewStyle,

    FinishedText: {
      color: colors.inverseBlackWhiteColor,
      fontFamily: fonts.semibold,
      fontSize: 12
    } as TextStyle
  })
