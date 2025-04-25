import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { POPUP_WIDTH } from '../../../../poker-tables/poker-modals/constants'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    MainContainer: {
      borderTopLeftRadius: 26,
      borderTopRightRadius: 26,
      width: POPUP_WIDTH,
      marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
      backgroundColor: colors.palette.white,
      overflow: 'hidden',
      alignContent: 'center'
    } as ViewStyle,

    parentView: {
      justifyContent: 'flex-end',
      flexGrow: 1,
      position: 'absolute',
      bottom: Device.isIOS ? 0 : -20
    } as ViewStyle,
    Header: {
      justifyContent: 'center',
      paddingBottom: 11,
      paddingTop: 8,
      backgroundColor: colors.palette.white,
      borderTopLeftRadius: 100,
      borderTopRightRadius: 100
    } as ViewStyle,
    Nudge: {
      alignSelf: 'center',
      backgroundColor: colors.palette.black00,
      borderRadius: 5,
      height: 4,
      width: 50
    } as ViewStyle,

    ButtonContainer: {
      flex: 1,
      borderRadius: 8,
      backgroundColor: colors.palette.blue04,
      marginHorizontal: 24,
      alignItems: 'center'
    } as ViewStyle,
    ButtonTitle: {
      color: colors.palette.white,
      fontSize: 14,
      fontFamily: fonts.semibold,
      paddingVertical: 13
    } as TextStyle,
    ButtonWrapper: {
      flexDirection: 'row',
      marginTop: 28,
      paddingBottom: 50
    } as ViewStyle,

    ImageContainer: {} as ViewStyle,
    Icon: {
      width: 96,
      height: 88,
      alignSelf: 'center',
      alignItems: 'center',
      position: 'absolute',
      zIndex: 1,
      top: -50
    } as ImageStyle,
    HeaderTextContainer: {
      alignItems: 'center',
      marginTop: 18,
      marginBottom: 60
    } as ViewStyle,
    CreditedTextContainer: {
      alignItems: 'center',
      justifyContent: 'flex-end',
      marginBottom: 4
    } as ViewStyle,
    HeadingText: {
      fontSize: 26,
      fontFamily: fonts.bold
    } as TextStyle,
    SubHeadingText: {
      fontSize: 14,
      color: colors.palette.gre7A7,
      marginTop: 6
    } as TextStyle,
    CreditedContainer: {
      flex: 1,
      backgroundColor: colors.palette.whiteE8,
      borderWidth: 0.994,
      borderColor: colors.palette.orangeD9,
      borderStyle: 'solid',
      borderRadius: 8,
      marginHorizontal: 32,
      justifyContent: 'flex-end'
    } as ViewStyle,
    CreditedText: {
      fontSize: 11,
      color: colors.palette.orangeBB,
      marginTop: 42
    } as TextStyle,
    CreditedValueText: {
      fontSize: 18,
      color: colors.palette.orangeCA,
      fontFamily: fonts.bold,
      marginTop: 6,
      includeFontPadding: false
    } as TextStyle,
    row: {
      flexDirection: 'row'
    } as ViewStyle,

    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
      marginStart: 4
    },

    BlindsIcon: {
      width: 16,
      height: 16
    },

    ItemDetailsContainer: {
      marginTop: 16,
      paddingHorizontal: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.palette.white,
      marginBottom: 1,
      marginHorizontal: 1.7,
      borderBottomLeftRadius: 8,
      borderBottomRightRadius: 8,
      paddingVertical: 7
    },

    BlindsText: {
      fontSize: 10,
      color: colors.palette.black212,
      marginLeft: 2
    },

    OfcRewardsStakeText: {
      fontSize: 10,
      fontFamily: fonts.semibold,
      textTransform: 'uppercase'
    },

    StakeContainer: {
      paddingVertical: 4,
      borderRadius: 2,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 64
    }
  })
