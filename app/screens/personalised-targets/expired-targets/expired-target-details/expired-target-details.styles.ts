import { colors, fonts } from "@theme";
import { StyleSheet } from "react-native";

export const styles  = StyleSheet.create({
    Header: {
        backgroundColor: 'transparent'
    },
    ExpiringContainer: {
        marginTop: 25,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    CloseIcon: {
        width: 12,
        height: 12,
        marginRight: 4
    },
    ExpiringText: {
        textAlign: 'center',
        color: colors.palette.redFEB
    },
    ExpiryText: {color: colors.palette.redFFF},
    TargetCoinContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    TargetCoinImage: {
        width: 16,
        height: 16
    },
    TargetText: {
        fontSize: 14,
        lineHeight: 16.8,
        color: colors.palette.white,
        marginLeft: 4
    },
})