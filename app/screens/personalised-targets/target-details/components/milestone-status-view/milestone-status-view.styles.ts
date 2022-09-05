import { colors } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    InprogressContainer: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: colors.palette.blueBED,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: 10 + 10,
        left: -28 - 9.5,
        zIndex: 9
    },
    InprogressGradient: {
        height: 16,
        width: 16,
        borderRadius: 8,
    },
    NotStartedContainer: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: colors.palette.blueBED,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: 10 + 10 + 6,
        left: -28 - 3,
        zIndex: 9
    },
    NotStartedGradient: {
        height: 8,
        width: 8,
        borderRadius: 4,
    },
    CompletedContainer: {
        justifyContent: 'center',
        position: 'absolute',
        top: 10 + 2,
        left: -28 - 11- 7,
        zIndex: 9,
        alignItems: 'center'
    },
    CompletedBackgroundContainer: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    CheckIcon: {
        width: 11,
        height: 7,
        top: 0.5,
        left: 0.5
    }
})