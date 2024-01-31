import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Row: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    ShieldInfoModalContainer: {
      justifyContent: 'flex-end',
    } as ViewStyle,

    ShieldInfoDetailsContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.whiteO1,
      borderWidth: 1,
      paddingHorizontal: 16,
      paddingVertical: 24,
    } as ViewStyle,

    OkayButton: {
      backgroundColor: colors.palette.blue04,
      padding: 10,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 4,
      marginTop: 14,
    } as ViewStyle,

    OkayButtonText: {
      color: colors.palette.white,
      fontSize: 16,
    } as TextStyle,

    Dragger: {
      // backgroundColor: isDark ? colors.palette.white : colors.palette.black00,
      // height: 4,
      // width: 57,
      // alignSelf: 'center',
      // marginTop: 4,
      // marginBottom: 30,
      // borderRadius: 16
    } as ViewStyle,

    ShieldIconContainer: {
      width: 40,
      height: 40,
      backgroundColor: colors.palette.whiteF9,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 16,
    } as ViewStyle,

    ShieldIcon: {
      width: 20,
      height: 24,
    } as ImageStyle,

    ShieldInfoHeading: {
      color: colors.palette.grey373,
      fontFamily: fonts.medium,
      fontSize: 16,
    } as TextStyle,

    ShieldInfoSubHeading: {
      color: colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
    } as TextStyle,

    ShieldInfoDetail: {
      borderRadius: 8,
      backgroundColor: colors.palette.black2120,
      marginTop: 14,
      paddingHorizontal: 16,
      paddingVertical: 21,
    } as ViewStyle,

    ShieldInfoDetailText: {
      color: colors.palette.grey909,
      fontSize: 12,
      // justifyContent: 'center',
      marginLeft: 6,
    } as TextStyle,

    BulletPoint: {
      fontSize: 4,
      marginTop: 4,
      color: colors.palette.grey909,
    } as TextStyle,

    FlexDirectionRow: {
      flexDirection: 'row',
    } as ViewStyle,
  })
