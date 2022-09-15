import { fonts, colors } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        marginTop: 40,
        marginHorizontal: 30
    },
    ContentContainer: {
        flexDirection: 'row',
    },
    TargetIcon: {
        width: 169,
        height: 124
    },
    InnerContainer: {
        marginLeft: 8
    },
    TotalWinningAmount: {
        fontFamily: fonts.medium,
        fontSize: 32,
        lineHeight: 38.4,
        color: colors.palette.white
    },
    TotalWiningsButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4
    },
    TotalWiningsText: {
        fontSize: 14,
        lineHeight: 16.8,
        color: colors.palette.white
    },
    ArrowDown: {
        height: 6,
        width: 11.25,
        marginLeft: 6,
    },
    CheckCoinsEarnedButton: {
        flexDirection: 'row',
        backgroundColor: colors.palette.green22,
        height: 24,
        marginTop: 16,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 10,
        borderRadius: 4
    },
    CheckCoinsEarnedText: {
        fontFamily: fonts.medium,
        fontSize: 14,
        lineHeight: 16.8,
        color: colors.palette.white
    },
    ArrowDownDefault: {
        height: 4.5,
        width: 8,
        marginLeft: 6,
        transform: [{rotate: '-90deg'}]
    }
})