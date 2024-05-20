import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    DigilockerDocuments: {
      flexGrow: 1,
      alignItems: 'center',
      paddingHorizontal: 16,
      position: 'relative',
      backgroundColor: colors.palette.white,
    } as ViewStyle,

    DigilockerDocumentsContainer: {
      flexGrow: 1,
      zIndex: 1,
      width: '100%',
    } as ViewStyle,

    ScreenBackground: {
      position: 'absolute',
      top: 0,
      zIndex: 0,
      width: 225,
      height: 110,
    } as ImageStyle,

    DigilockerDocumentsTitle: {
      marginTop: 45,
      marginBottom: 40,
      color: colors.palette.black212,
      fontSize: 20,
      lineHeight: 24,
      fontFamily: fonts.medium,
      textAlign: 'center',
    } as TextStyle,

    NeedContainer: {
      borderWidth: 1,
      borderRadius: 8,
      borderColor: colors.palette.green50,
      backgroundColor: colors.palette.grey8F8,
      alignItems: 'center',
      paddingTop: 20,
    } as ViewStyle,

    Row: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    GreenStrip: {
      backgroundColor: colors.palette.green50,
      paddingVertical: 7,
      paddingHorizontal: 13,
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: -1,
      borderBottomLeftRadius: 8,
      borderBottomRightRadius: 8,
    } as ViewStyle,

    LockIcon: {
      width: 17,
      height: 16,
      marginRight: 9,
    } as ImageStyle,

    LockIconText: {
      color: colors.palette.black212,
      fontSize: 14,
      lineHeight: 24,
      fontFamily: fonts.medium,
    } as TextStyle,

    DescriptionText: {
      color: colors.palette.black80,
      fontSize: 12,
      lineHeight: 16,
      textAlign: 'center',
      paddingHorizontal: 18,
      marginTop: 8,
      marginBottom: 16,
    } as TextStyle,

    ShieldCircle: {
      height: 16,
      width: 16,
      borderRadius: 16,
      backgroundColor: colors.palette.white,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 8,
    } as ViewStyle,

    ShieldImage: {
      height: 10,
      width: 10,
      tintColor: colors.palette.green50,
    } as ImageStyle,

    ShieldText: {
      fontSize: 12,
      lineHeight: 16,
      color: colors.palette.white,
    } as TextStyle,

    MakeSureContainer: {
      borderRadius: 8,
      backgroundColor: colors.palette.grey8F8,
      alignItems: 'center',
      paddingTop: 21,
      paddingHorizontal: 16,
      paddingBottom: 13,
      marginTop: 40,
    } as ViewStyle,

    InfoIcon: {
      height: 24,
      width: 24,
      marginRight: 11,
    } as ImageStyle,

    InfoIconText: {
      flex: 1,
      color: colors.palette.black212,
      fontSize: 12,
      lineHeight: 15,
      fontFamily: fonts.medium,
      paddingRight: 10,
    } as TextStyle,

    IssuedContainer: {
      borderRadius: 8,
      backgroundColor: colors.palette.white,
      alignItems: 'center',
      paddingTop: 6,
      paddingHorizontal: 15,
      paddingBottom: 15,
      marginTop: 21,
      width: '100%',
    } as ViewStyle,

    ArrowIcon: {
      height: 24,
      width: 24,
      marginRight: 4,
      tintColor: colors.palette.black80,
    } as ImageStyle,

    ArrowDownIcon: {
      transform: [{ rotate: '90deg' }],
    } as ImageStyle,

    ArrowUpIcon: {
      transform: [{ rotate: '270deg' }],
    } as ImageStyle,

    CheckIcon: {
      height: 16,
      width: 16,
      tintColor: colors.palette.green4E,
      marginRight: 6,
    } as ImageStyle,

    SpaceView: {
      width: 36,
    } as ViewStyle,

    NameText: {
      color: colors.palette.black212,
      fontSize: 12,
      lineHeight: 16,
      flex: 1,
    } as TextStyle,

    MarginVertical4: {
      marginVertical: 4,
    } as TextStyle,

    FlexDirectionRow: {
      flexDirection: 'row',
    } as ViewStyle,

    BottomAction: {
      flex: 1,
      justifyContent: 'flex-end',
      paddingVertical: 24,
    } as ViewStyle,

    ProceedButton: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
    } as ViewStyle,

    ProceedButtonText: {
      color: colors.palette.white,
      fontSize: 14,
      textTransform: 'capitalize',
    } as TextStyle,
  })
