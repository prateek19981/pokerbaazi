import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../../screens/poker-tables/poker-modals/constants'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    ParentContainer: {
      flex: 1,
      maxHeight: 500
    } as ViewStyle,

    Container: {
      marginHorizontal: 16,
      marginTop: 16,
      marginBottom: Device.insetBottom || 16,
      borderRadius: 16,
      flex: 1,
      backgroundColor: colors.sideDrawerContentBackgroundColorV2,
      overflow: 'hidden'
    } as ViewStyle,

    ContentContainer: {
      paddingBottom: 16
    } as ViewStyle,

    HeaderContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'center',
      marginHorizontal: 16,
      marginTop: 16
    } as ViewStyle,

    StatsHeader: {
      textAlign: 'center',
      color: colors.sideDrawerHeaderTextColorV2,
      fontSize: 18,
      marginRight: 16,
      fontFamily: fonts.semibold
    } as TextStyle,

    ListHeaderContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingHorizontal: 16,
      paddingVertical: 16,
      backgroundColor: colors.sideDrawerContentBackgroundColorV2
    } as ViewStyle,

    StatsListHeaderText: {
      textAlign: 'left',
      color: colors.sideDrawerHeaderTextColorV2,
      fontSize: 12,
      fontFamily: fonts.medium
    } as TextStyle,

    InfoContainer: {
      paddingHorizontal: 16,
      paddingVertical: 16,
      borderWidth: 2,
      borderColor: colors.palette.transparent,
      borderRadius: 16
    } as ViewStyle,

    InfoContainerSeparator: {
      borderBottomWidth: 0.8,
      marginHorizontal: 20,
      borderBottomColor: colors.sideDrawerSeparatorColorV2
    } as ViewStyle,

    InfoHeader: {
      color: colors.sideDrawerHeaderTextColorV2,
      fontSize: 14,
      fontFamily: fonts.semibold
    } as TextStyle,

    InfoMessage: {
      color: colors.sideDrawerSecondaryContentTextColorV2,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginTop: 6
    } as TextStyle,

    BottomSheetHandleIndicatorStyle: {
      backgroundColor: colors.palette.white
    } as ViewStyle,

    BottomSheetBackgroundStyle: {
      backgroundColor: colors.sideDrawerBackgroundColorV2
    } as ViewStyle,

    BottomSheetContainerStyle: {
      width: POPUP_WIDTH,
      marginHorizontal: POPUP_MARGIN_HORIZONTAL
    } as ViewStyle
  })
