import { colors } from "@theme";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

export const styles = StyleSheet.create({
    BlindContainer: {
        paddingHorizontal: 16,
        paddingTop: 24,
        height: "100%"
    } as ViewStyle,

    BlindFromText: {
        fontSize: 14,
        lineHeight: 17,
        color: colors.palette.black00
    } as TextStyle,

    FromPickerContainer: {
        maxHeight: 40,
        marginTop: 8
    } as ViewStyle,

    BlindToContainer: {
        marginTop: 30,
    } as ViewStyle,

    BlindToInactive: {display:  'none'}  as ViewStyle,

    DropDownContentContainer: {
        borderWidth: 1,
        borderColor: colors.palette.greyE9E,
        maxHeight: 294
    } as ViewStyle,

    DropDownContainer: {
        borderWidth: 0,
        borderRadius: 2,
        backgroundColor: colors.palette.greyE9E
    } as ViewStyle,

    ListItemContainer: {
        borderTopWidth: 1,
        borderColor: colors.palette.greyE9E,
    } as ViewStyle,

    LabelText: {
        fontSize: 14,
        lineHeight: 16.8
    } as TextStyle,

    GameFormatContainer: {
        paddingHorizontal: 18,
        paddingTop: 24
    } as ViewStyle,

    GameFormatContentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30
    } as ViewStyle,

    GameFormatButton: {
        width: 18,
        height: 18,
        borderWidth: 2,
        borderColor: colors.palette.grey909,
        borderRadius: 2
    } as ViewStyle,

    CheckImage: {
        width: 15,
        height: 15
    },

    GameFormatText: {
        marginLeft: 18,
        fontSize: 14,
        lineHeight: 16.8,
        color: colors.palette.gre7A7
    } as TextStyle,


})
