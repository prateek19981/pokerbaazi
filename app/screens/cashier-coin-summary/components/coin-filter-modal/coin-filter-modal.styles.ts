import { colors, fonts } from "@theme";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        backgroundColor: colors.palette.white,
        height: "100%",
    } as ViewStyle,

    ContentContainer: {
        flex: 1,
        flexDirection: 'row'
    } as ViewStyle,

    FilterListContainer: {
        width: '40%',
        backgroundColor: colors.palette.greyE9E,
    } as ViewStyle,

    FilterContainer: {
        width: '60%',
        backgroundColor: colors.palette.white,
    } as ViewStyle,

    FooterContainer: {
        height: 80,
        borderTopWidth: 1,
        borderColor: colors.palette.greyD3D,
        justifyContent: 'center',
        alignItems: 'center'
    } as ViewStyle,

    ApplyButtonContainer: {
        height: 40,
        minWidth: 192,
        backgroundColor: colors.palette.blue04,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5
    } as ViewStyle, 

    ApplyButtonText: {
        color: colors.palette.white,
        fontSize: 16,
        lineHeight: 20
    } as TextStyle,

    FilterHeaderContainer: {
        height: 108,
        backgroundColor: colors.palette.blue04,
        justifyContent: 'flex-end',
        paddingBottom: 12.7,
        paddingHorizontal: 21,
    } as ViewStyle,

    HeaderContentContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    } as ViewStyle,

    CloseIcon: {
        width: 18,
        height: 18,
    },

    FilterTitleText: {
        fontSize: 16,
        fontFamily: fonts.medium,
        color: colors.palette.white
    } as TextStyle,

    ClearFilterText: {
        fontSize: 14,
        color: colors.palette.white
    } as TextStyle,

    FilterTitle: {
        fontSize: 14,
        lineHeight: 17,
        color: colors.palette.grey,
        marginBottom: 1
    } as TextStyle,

    FilterTabContainer: {
        minHeight: 48,
        justifyContent: 'center',
        paddingHorizontal: 16
    } as ViewStyle,

    SelectedFilterContainer: {
        backgroundColor: colors.palette.white,
        borderLeftWidth: 4,
        borderColor: colors.palette.blue67 
    } as ViewStyle,

    SelectedText: {
        fontSize: 12,
        lineHeight: 16,
        color: colors.palette.blue04
    } as TextStyle,

    

})