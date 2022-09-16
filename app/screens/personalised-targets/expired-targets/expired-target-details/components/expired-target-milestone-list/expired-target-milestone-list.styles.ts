import { fonts, colors } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        width: 152,
        height: 185,
        paddingVertical: 11,
    },
    MilestoneTagContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginHorizontal: 11
    },
    MilestoneText: {
        fontFamily: fonts.medium,
        fontSize: 10,
        lineHeight: 12,
        color: colors.palette.white
    },
    ExpiredText: {
        fontSize: 10,
        lineHeight: 12,
        color: colors.palette.redFF9
    },
    ClaimContainer: {
        marginTop: 10,
        height: 20,
        maxWidth: 89,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.palette.green087,
        borderRadius: 2,
        marginHorizontal: 11
    },
    ClaimText: {
        fontSize: 10,
        lineHeight: 12,
        color: colors.palette.white
    },
    Divider: {
        height: 1,
        width: "100%",
        backgroundColor: colors.palette.grey194,
        marginVertical: 12
    },
    PrizeContainer: {
        paddingHorizontal: 11
    },
    TotalPrizeClaimed: {
        color: colors.palette.grey065,
        fontSize: 10,
        lineHeight: 12
    },
    TotalClaimAmount: {
        fontFamily: fonts.medium,
        fontSize: 14,
        lineHeight: 16,
        color: colors.palette.white,
        marginTop: 4
    },
    CoinContainer: {
        paddingHorizontal: 11
    },
    CoinText: {
        color: colors.palette.grey065,
        fontSize: 10,
        lineHeight: 12
    },
    CoinSpentContainer: {
        flexDirection: 'row',
        marginTop: 4
    },
    MoneyIcon: {
        height: 16,
        width: 16
    },
    CoinSpentText: {
        fontFamily: fonts.medium,
        fontSize: 14,
        lineHeight: 16,
        color: colors.palette.white,
        marginLeft: 4
    }
    
})