import { colors } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        paddingHorizontal: 16,
        paddingTop: 15
    },
    ProgressHead: {
        width: 42,
        height: 56,
        alignItems: 'center',
        paddingVertical: 5,
    },
    UserAvatar: {
        height: 28,
        width: 28,
    },
    ProgressRemaining: {
        width: 8,
        borderWidth: 1,
        marginLeft: 17,
        top: -12,
        zIndex: -2,
        borderColor: colors.palette.blue0C5
    },
    ProgressAchieved: {
        height: 90,
        position: 'absolute',
        width: 8,
        zIndex: -1,
        top: 57,
        left: 17 + 16,
    },
    ProgressCoin: {
        height: 27,
        width: 27
    }
})