import { colors } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        paddingHorizontal: 16,
    },
    ProgressRemaining: {
        width: 8,
        borderWidth: 1,
        marginLeft: 17,
        zIndex: -2,
        borderColor: colors.palette.blue0C5
    },
    ProgressAchieved: {
        position: 'absolute',
        width: 8,
        zIndex: -1,
        top: 0,
        left: 17 ,
    },
    ProgressCoin: {
        height: 8,
        width: 8
    },
    ProgressIndicator: {
        position: 'absolute',
        left: 17,
        width: 10,
        height: 10,
        borderRadius: 5,
    }
})