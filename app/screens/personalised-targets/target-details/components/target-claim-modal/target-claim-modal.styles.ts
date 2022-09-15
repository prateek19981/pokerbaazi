import { colors, fonts } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    TargetCoinContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 4
    },
    TargetCoinImage: {
        width: 24,
        height: 24
    },
    TargetText: {
        fontSize: 32,
        lineHeight: 38.4,
        fontFamily: fonts.semibold,
        color: colors.palette.white,
        marginLeft: 4
    },
    NotStartedPrizeContainer: {
        flexDirection: 'row',
        marginTop: 8,
        height: 24,
        borderWidth: 1,
        borderColor: colors.palette.yellowFFD5,
        alignItems: 'center',
        width: 182,
        borderRadius: 4,
        backgroundColor: colors.palette.blue0B3,
        alignSelf: 'center'
    },
    MoneyIcon: {
        width: 22,
        height: 16.25
    },
    PrizeText: {
        fontFamily: fonts.medium,
        fontSize: 12,
        lineHeight: 16,
        color: colors.palette.white,
        marginLeft: 4
    },
})