import { fonts } from "@theme";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
    Container: {
      height: 198,
      borderRadius: 16,
      backgroundColor: colors.palette.white,
      marginTop: 16,
      paddingLeft: 27,
      paddingRight: 20,
      flexDirection: 'row'
    } as ViewStyle,

    BetInfoContainer: {
        flex: 1,
        paddingVertical: 41
    } as ViewStyle,

    BetInfo: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    } as ViewStyle,

    Progress: {
        flex: 1,
        color: colors.palette.grey92,
        fontWeight: '500',
        fontFamily: fonts.medium,
        fontSize: 14,
        lineHeight: 17,
    } as TextStyle,

    BulletContainer: {
        flex: 3,
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 5,
    } as ViewStyle,

    Bullet: {
        width: 7,
        height: 7,
        borderRadius: 7
    } as ViewStyle,

    BetType: {
        color: colors.palette.grey92,
        fontWeight: '400',
        fontFamily: fonts.regular,
        fontSize: 12,
        lineHeight: 15,
        opacity: 0.6,
        marginLeft: 10
    } as TextStyle,

    BetProgressContainer: {
        flex:1,
        alignItems: 'center',
        justifyContent: 'space-between',
        marginVertical: 17,
    } as ViewStyle
  })