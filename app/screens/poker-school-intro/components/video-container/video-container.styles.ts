import { colors, fonts } from "@theme";
import { Device } from "@utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    CardContainer: {
        minHeight: 290,
        borderRadius: 8,
        backgroundColor: colors.palette.white,
        paddingHorizontal: 14,
        paddingVertical: 13
    },
    VideoContainer: {
        height: Device.horizontalScale(181),
        borderRadius: 4,
    },
    Title: {
        marginTop: 16,
        fontSize: 16,
        lineHeight: 20,
        fontFamily: fonts.medium,
        color: colors.palette.grey41
    },
    Description: {
        marginTop: 4,
        fontSize: 12,
        lineHeight: 20,
        color: colors.palette.grey41
    }
})