import { colors, fonts } from "@theme";
import { Device } from "@utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    ImageBackground: {
        backgroundColor: colors.palette.white,
        flex: 1
    },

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
    EligibleContainer: {
        marginTop: 22,
    },
    EligibleText: {
        fontSize: 14,
        lineHeight: 16.8,
        color: colors.palette.greyE9E,
        textAlign: 'center'
    },
    TargetCoinContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    TargetCoinImage: {
        width: 24,
        height: 24
    },
    TargetText: {
        fontSize: 32,
        lineHeight: 38.4,
        fontFamily: fonts.semibold,
        color: colors.palette.white,
        marginLeft: 4
    },
    ClaimContainer: {
        marginTop: 15.5,
        flexDirection: 'row',
        marginHorizontal: 17,
        paddingHorizontal: 22
    },
    PrizeContainer: {
        flex:1,
        paddingHorizontal: 18
    },
    PrizeText: {
        fontSize: 18,
        lineHeight: 21.6,
        fontFamily: fonts.medium,
        color: colors.palette.white
    },
    PrizeClaimTitle: {
        fontSize: 14,
        lineHeight: 16.8,
        color: colors.palette.greyE9E,
        marginTop: 2
    },
    TotalClaimContainer: {
        flex:1,
        paddingHorizontal: 18,
        borderLeftWidth: 1,
        borderColor: colors.palette.greyE9E
    },
    ContentContainer: {
        flex: 1,
        marginBottom: 50
    },
    ProgressContainer: {
        flexDirection: 'row',
    },
    MilestoneContainer: {
        // marginTop: 80,
        marginLeft: 4
    },
    TermsConditionsContainer: {
        height: 54,
        width: Device.screenWidth - 32,
        left: 16,
        right: 16,
        bottom: 34,
        // position: 'absolute',
        // alignSelf: 'flex-end',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.palette.blue183,
        borderRadius: 4,
        paddingHorizontal: 15
    },
    TncText: {
        fontFamily: fonts.medium,
        fontSize: 14,
        lineHeight: 16.8,
        color: colors.palette.greyF2
    },
    TncIcon: {
        width: 10,
        height: 18
    },
    ViewDetailsIcon: {
        transform: [{rotate: '-90deg'}],
        width: 8,
        height: 4.6,
        marginLeft: 8
    },
    ViewDetailsText: {
        fontFamily: fonts.medium,
        fontSize: 12,
        lineHeight: 16,
        color: colors.palette.white,
    },
    ViewDetailsButton: {
        borderBottomWidth: 1,
        flexDirection: 'row',
        width: 85,
        alignSelf: 'center',
        marginTop: 8,
        paddingBottom: 6,
        borderBottomColor: colors.palette.white,
        alignItems: 'center'
    },
    ProgressHead: {
        width: 42,
        height: 56,
        alignItems: 'center',
        paddingVertical: 5,
        zIndex: 4,
        marginTop: 30,
        marginLeft: 16,
        top: 10
    },
    UserAvatar: {
        height: 28,
        width: 28,
    },
})