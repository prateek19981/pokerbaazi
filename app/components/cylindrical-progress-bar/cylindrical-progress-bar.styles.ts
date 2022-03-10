import { colors, fonts } from "@theme";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

export const styles = StyleSheet.create({

    Wrapper: {
       height: 500,
       marginTop: 12,
       paddingVertical: 20,
       backgroundColor: colors.palette.black19,
       alignItems: 'center',
       justifyContent: 'center',
    } as ViewStyle,

    Container: {
        alignItems: 'center'
    } as ViewStyle,

    ContentContainer: {
        height: 300,
        width: 26,
        backgroundColor: colors.palette.transparent
    } as ViewStyle,

    PercentageText: {
        fontFamily: fonts.regular,
        fontSize: 16,
        textAlign: 'center',
        fontWeight: '400',
        lineHeight: 20,
        color: colors.palette.white,
        opacity: 0.6
    } as TextStyle,

    PercentageTextOrientation: {
        marginBottom: 9,
        transform: [{rotate: '-90deg'}]
    } as TextStyle,


    ProgressBackgroundTopCircle: {
        borderRadius: 26/2,
        position: 'absolute',
        top: 0,
        opacity: 0.2
    } as ViewStyle,

    ProgressBackground: {
        borderRadius: 13,
        height: '100%',
        backgroundColor: colors.palette.blue26,
        opacity: 0.1
    } as ViewStyle,

    ProgressBarContainer: {
        position: 'absolute',
        bottom: 0,
        borderRadius: 11,
    } as ViewStyle,

    ProgressBar: {
        position: 'absolute',
        bottom: 0,
        backgroundColor: colors.palette.blue26,
        borderRadius: 11,
        opacity:0.5,
        height: '100%'
    } as ViewStyle,

    ProgressBarCircle: {
        position: 'absolute',
        top: 0
    } as ViewStyle,

    ProgressBackgroundBottomCircle: {
        position: 'absolute',
        bottom: 0,
        opacity:0.1
    } as ViewStyle,

    HorizontalProgress: {
        transform: [{rotate: '90deg'}]
    } as ViewStyle,

    VerticalProgress: {
        transform: [{rotate: '0deg'}]
    } as ViewStyle
})