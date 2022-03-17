import { colors, fonts } from "@theme";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        alignItems: 'center'
    } as ViewStyle,

    PercentageText: {
        fontFamily: fonts.regular,
        fontSize: 16,
        textAlign: 'center',
        fontWeight: '400',
        lineHeight: 20,
        color: colors.palette.black00,
        opacity: 0.6
    } as TextStyle,

    ContentContainer: {
        backgroundColor: colors.palette.transparent,
        marginTop: 9
    } as ViewStyle,

    PercentageTextOrientation: {
        transform: [{rotate: '-90deg'}]
    } as TextStyle,

    ProgressBackgroundEllipse: {
        position: 'absolute',
        opacity: 0.2
    } as ViewStyle,

    ProgressBackgroundEllipseRowOrientation: {
        right: -5,
        transform: [{rotate: '90deg'}],
        justifyContent: 'center'
    } as ViewStyle,

    TopAlign: {
        top: 0
    } as ViewStyle,

    ProgressBackground: {
        borderRadius: 13,
        backgroundColor: colors.palette.blue26,
        opacity: 0.1
    } as ViewStyle,

    FullWidth: {
        width: '100%'
    } as ViewStyle,

    FullHeight: {
        height: '100%'
    } as ViewStyle,

    ProgressBarContainer: {
        position: 'absolute',
        borderRadius: 11,
    } as ViewStyle,

    LeftAlign: {
        left: 0
    } as ViewStyle,

    BottomAlign: {
        bottom: 0
    } as ViewStyle,

    ProgressBar: {
        position: 'absolute',
        backgroundColor: colors.palette.blue26,
        borderRadius: 11,
        opacity:0.5,
    } as ViewStyle,

    ProgressBarEllipse: {
        position: 'absolute',
    } as ViewStyle,

    ProgressBarEllipseOrientation: {
        right: -5,
        transform: [{rotate: '90deg'}]
    } as ViewStyle,

    ProgressBackgroundBottomCircle: {
        position: 'absolute',
    } as ViewStyle,

    HorizontalProgress: {
        transform: [{rotate: '90deg'}]
    } as ViewStyle,

    VerticalProgress: {
        transform: [{rotate: '0deg'}]
    } as ViewStyle
})