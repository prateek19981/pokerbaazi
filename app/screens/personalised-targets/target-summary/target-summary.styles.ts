import { colors } from "@theme";
import { StyleSheet, ViewStyle } from "react-native";

export const styles = StyleSheet.create({
    LoadingContainer: StyleSheet.absoluteFill as ViewStyle,
    ListFooter: {
        top: -1,
        backgroundColor: colors.palette.white,
    },
    LottieContainerStyle: {
        backgroundColor: colors.palette.white,
    },
})