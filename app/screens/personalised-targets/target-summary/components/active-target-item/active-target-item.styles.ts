import { fonts, colors } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    ProgressContainer: {
        marginTop: 5.64,
        alignSelf: 'center',
        width: 267,
        position: 'absolute',
        bottom: 9
    },
    ProgressContentContainer: {
        marginTop: 8,
        flexDirection: 'row',
        alignItems: 'center'
    },
    EarnText: {
        fontFamily: fonts.medium,
        fontSize: 10,
        lineHeight: 12,
        color: colors.palette.white,
        marginRight: 2
    },
    InProgressMoneyCoin: {
        width: 12,
        height: 12,
    },
    InProgressMoreCoinText: {
        fontFamily: fonts.medium,
        fontSize: 10,
        lineHeight: 12,
        color: colors.palette.white,
        marginLeft: 2
    },
})