import { colors } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        height: 3.64,
        borderRadius: 18,
        backgroundColor: colors.palette.purpleBCA
    },
    CoinShadow: {
        width: 22,
        height: 22,
    },
    CoinShadowContainer: {
        left: -3,
        top: -6,
        zIndex: 2
    },
    ProgressCoin: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: colors.palette.yellowFFF9,
        position: 'absolute',
        zIndex: 99,
        left: 4,
        top: 2.5
    },
    ProgressIndicator: {
        position: 'absolute',
        zIndex: 3
    },
    Progress: {
        height: 3.64,
        borderRadius: 18,
        top: 3.5,
        zIndex: 1
    }
})