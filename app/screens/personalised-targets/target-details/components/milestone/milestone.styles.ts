import { colors, fonts } from "@theme";
import { Device } from "@utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        paddingLeft: 4 + 11,
        marginBottom: 14,
        paddingRight: 8,
    },
    NotStartedContainer: {
        minHeight: 88,
        zIndex: 3,
        width: Device.screenWidth - 76 - 20,
        borderWidth: 1,
        backgroundColor: colors.palette.blue1C3,
        borderColor: colors.palette.blue477
    },
    NotStartedAbsoluteContainer: {
        width: 10,
        height: 20,
        top: 22,
        backgroundColor: colors.palette.blue1C3,
        zIndex: 3,
        position: 'absolute',
    },
    NotStartedTooltipPoint: {
        width: 13,
        height: 13,
        borderWidth: 1,
        top: 18 + 7,
        transform: [{rotate: '45deg' }],
        left: -6.5,
        backgroundColor: colors.palette.blue1C3,
        borderColor: colors.palette.blue477
    },
    MilestoneTitle: {
        fontFamily: fonts.medium,
        fontSize: 10,
        lineHeight: 12,
        color: colors.palette.white
    },
    TargetCompletedText: {
        fontFamily: fonts.medium,
        fontSize: 12,
        lineHeight: 16,
        color: colors.palette.white,
        marginTop: 10
    },
    NotStartedPrizeContainer: {
        flexDirection: 'row',
        marginTop: 6,
        height: 24,
        paddingHorizontal: 3,
        borderWidth: 1,
        borderColor: colors.palette.yellowFFD5,
        alignItems: 'center',
        width: 182,
        borderRadius: 4,
        backgroundColor: colors.palette.blue0B3
    },
    MoneyIcon: {
        width: 22,
        height: 16.25
    },
    PrizeText: {
        fontFamily: fonts.medium,
        fontSize: 12,
        lineHeight: 16,
        color: colors.palette.white,
        marginLeft: 4
    },
    NotStartedBottomCutView: {
        position: 'absolute',
        width: 20,
        height: 35,
        backgroundColor: colors.palette.blue102,
        bottom: -13,
        right: -6,
        transform: [{rotate: '45deg'}],
        borderColor: colors.palette.blue477,
        borderLeftWidth: 1
    },
    InProgressContainer: {
        minHeight: 88,
        zIndex: 3,
        width: Device.screenWidth - 76 - 20,
        borderWidth: 1,
        backgroundColor: colors.palette.purple4C2,
        borderColor: colors.palette.purple935
    },
    InProgressAbsoluteContainer: {
        width: 10,
        height: 20,
        top: 22,
        backgroundColor: colors.palette.purple4C2,
        zIndex: 3,
        position: 'absolute',
    },
    InProgressTooltipPoint: {
        width: 13,
        height: 13,
        borderWidth: 1,
        top: 18 + 7,
        transform: [{rotate: '45deg' }],
        left: -6.5,
        backgroundColor: colors.palette.purple4C2,
        borderColor: colors.palette.purple935
    },
    InProgressPrizeContainer: {
        flexDirection: 'row',
        marginTop: 6,
        height: 24,
        paddingHorizontal: 3,
        borderWidth: 1,
        borderColor: colors.palette.yellowFFD5,
        alignItems: 'center',
        width: 182,
        borderRadius: 4,
        backgroundColor: colors.palette.purple401
    },
    ProgressContainer: {
        marginTop: 13.64
    },
    ProgressContentContainer: {
        marginTop: 8,
        flexDirection: 'row',
        alignItems: 'center'
    },
    EarnText: {
        fontFamily: fonts.medium,
        fontSize: 10,
        lineHeight: 12,
        color: colors.palette.white,
        marginRight: 2
    },
    InProgressMoneyCoin: {
        width: 12,
        height: 12,
    },
    InProgressMoreCoinText: {
        fontFamily: fonts.medium,
        fontSize: 10,
        lineHeight: 12,
        color: colors.palette.white,
        marginLeft: 2
    },
    InProgressBottomCutView: {
        position: 'absolute',
        width: 20,
        height: 35,
        backgroundColor: colors.palette.blue102,
        bottom: -13,
        right: -6,
        transform: [{rotate: '45deg'}],
        borderColor: colors.palette.purple935,
        borderLeftWidth: 1
    },
    CompletedContainer: {
        minHeight: 88,
        zIndex: 3,
        width: Device.screenWidth - 76 - 20,
        borderWidth: 1,
        backgroundColor: colors.palette.green2E6,
        borderColor: colors.palette.green5AA
    },
    CompletedAbsoluteContainer: {
        width: 10,
        height: 20,
        top: 22,
        backgroundColor: colors.palette.green2E6,
        zIndex: 3,
        position: 'absolute',
    },
    CompletedTooltipPoint: {
        width: 13,
        height: 13,
        borderWidth: 1,
        top: 18 + 7,
        transform: [{rotate: '45deg' }],
        left: -6.5,
        backgroundColor: colors.palette.green2E6,
        borderColor: colors.palette.green5AA
    },
    CompletedContentContainer: {
        paddingLeft: 4 + 11,
        marginBottom: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingRight: 8
    },
    CompletedPrizeContainer: {
        flexDirection: 'row',
        marginTop: 6,
        height: 24,
        paddingHorizontal: 3,
        borderWidth: 1,
        borderColor: colors.palette.yellowFFD5,
        alignItems: 'center',
        width: 182,
        borderRadius: 4,
        backgroundColor: colors.palette.green0C5
    },
    ClaimContainer: {
        justifyContent: 'flex-end',
    },
    ClaimedText: {
        fontFamily: fonts.medium,
        fontSize: 10,
        lineHeight: 12,
        color: colors.palette.green55C,
        marginBottom: 4
    },
    ClaimButton: {
        width: 58,
        height: 30,
        backgroundColor: colors.palette.greenB9D,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 0
    },
    ClaimCutView: {
        position: 'absolute',
        width: 10,
        height: 25,
        backgroundColor: colors.palette.green2E6,
        bottom: -10,
        right: -1,
        transform: [{rotate: '47deg'}],
    },
    ClaimText: {
        fontFamily: fonts.medium,
        fontSize: 14,
        lineHeight: 19,
        color: colors.palette.green043
    },
    CompletedBottomCutView: {
        position: 'absolute',
        width: 20,
        height: 35,
        backgroundColor: colors.palette.blue102,
        bottom: -13,
        right: -6,
        transform: [{rotate: '45deg'}],
        borderColor: colors.palette.green5AA,
        borderLeftWidth: 1
    }
})