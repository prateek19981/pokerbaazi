import { fonts, colors } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        marginBottom: 32,
        flexDirection: 'row',
        minHeight: 43,
        justifyContent: 'space-around'
    },
    DisplayAmount: {
        fontFamily: fonts.medium,
        fontSize: 18,
        lineHeight: 21.6,
        color: colors.palette.white,
        textAlign: 'center'
    },
    StatContainer: {
        flexDirection: 'row',
        marginTop: 6,
        justifyContent: 'center'
    },
    StatTitle: {
        fontSize: 12,
        lineHeight: 14.4,
        color: colors.palette.grey050,
        textAlign: 'center'
    },
    InfoIcon: {
        width: 13.3,
        height: 13.3,
        marginLeft: 4.3
    },
})