import { colors, fonts } from "@theme";
import { Device } from "@utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    TargetCoinContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 4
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
    NotStartedPrizeContainer: {
        flexDirection: 'row',
        marginTop: 8,
        height: 24,
        borderWidth: 1,
        borderColor: colors.palette.yellowFFD5,
        alignItems: 'center',
        width: 182,
        borderRadius: 4,
        backgroundColor: colors.palette.blue0B3,
        alignSelf: 'center'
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
    BgImage: {
        borderRadius: 16,
    },
    ImageContainer: {
        minHeight: 400,
        width: Device.screenWidth - 20,
        alignSelf: 'center',
        alignItems: 'center',
    },
    TargetIconContainer: {
        marginTop: 20,
        zIndex: 9
    },
    TargetIcon: {
        width: 182,
        height: 134,
    },
    PrizeContainer: {
        backgroundColor: colors.palette.blue061,
        minHeight: 178 ,
        width: '80%',
        borderRadius: 8,
        top: -50,
        zIndex: 1,
        alignItems: 'center',
        paddingTop: 29,
        paddingBottom: 16,
    },
    CoinsText: {
        color: colors.palette.greyE9E,
        fontSize: 14,
        lineHeight: 16.8,
        textAlign: 'center'
    },
    PrizeToClaimText: {marginTop: 9},
    Divider: {
        width: 50,
        height: 1,
        backgroundColor: colors.palette.grey037,
        alignSelf: 'center',
        marginVertical: 8
    },
    FooterContainer: {
        marginTop: 24,
        top: -50,
    },
    ClaimAlertText: {
        fontSize: 16,
        lineHeight: 20,
        color: colors.palette.greyF2,
        textAlign: 'center'
    },
    FooterButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 19,
    },
    CancelButton: {
        height: 39,
        paddingHorizontal: 40,
        borderWidth: 1,
        borderRadius: 5,
        borderColor: colors.palette.greyBDB,
        justifyContent: 'center',
        alignItems: 'center'
    },
    CancelText: {
        fontSize: 16,
        lineHeight: 19,
        color: colors.palette.greyBDB,
    },
    Separator: {
        width: 24
    },
    ClaimButton: {
        height: 39,
        paddingHorizontal: 25,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.palette.green22
    },
    ClaimText: {
        fontSize: 16,
        lineHeight: 19,
        color: colors.palette.white
    }
})