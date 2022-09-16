import { colors, fonts } from "@theme";
import { Device } from "@utils";
import { StyleSheet, ViewStyle } from "react-native";

export const styles = StyleSheet.create({
    LoadingContainer: StyleSheet.absoluteFill as ViewStyle,
    ListFooter: {
        top: -1,
        backgroundColor: colors.palette.white,
    },
    LottieContainerStyle: {
        backgroundColor: colors.palette.white,
        maxHeight: 427,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 36
    },
    EmptyListContainer: {
        minHeight: 193,
        width: 270,
    },
    ViewExpiredTargetsButton: {
        paddingVertical: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    ViewExpiredTargetText: {
        fontSize: 14,
        lineHeight: 16.8,
        color: colors.palette.white
    },
    ArrowDown: {
        height: 5,
        width: 9,
        marginLeft: 6,
        transform: [{ rotate: '-90deg' }]
    },
    ViewClaimContainer: {
        paddingTop: 24,
        backgroundColor: colors.palette.white,
    },
    ViewClaimButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    ViewClaimText: {
        fontSize: 14,
        lineHeight: 16.8,
        color: colors.palette.black,
        fontFamily: fonts.medium,
    },
    NoActiveContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    NoActiveIcon: {
        width: Device.screenWidth - 32,
        height: 134,
    },
    GetActiveTargetContainer: {
        marginBottom: 24,
    },
    RecentClaimContainer: {
        backgroundColor: colors.palette.white,
        paddingHorizontal: 16,
    },
    ClaimItemContainer: {
        minHeight: 77,
        alignItems: 'center',
        paddingTop: 15,
        borderColor: colors.palette.grey,
    }
})