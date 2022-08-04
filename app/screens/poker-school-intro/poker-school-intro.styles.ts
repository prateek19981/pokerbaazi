import { colors } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        flex: 1
    },
    ImageBackgroundContainer: {
        flexGrow: 1,
    },
    DescriptionContainer: {
        marginTop: 22,
        marginHorizontal: 26
    },
    MainDescriptionText: {
        color: colors.palette.white,
        textAlign: 'center',
        lineHeight: 20,
        fontSize: 14
    },
    VideoListContainer: {
        marginTop: 16,
        marginHorizontal: 16,
        marginBottom: 27
    },
    VideoContainer: {
        marginVertical: 8
    },
    ImageContainer: {
        marginHorizontal: 16,
        alignItems: 'center',
        marginBottom: 14
    },
    Image: {
        width: 170,
        height: 47
    },
    DownloadContainer: {
        paddingHorizontal: 80,
        marginBottom: 40,
    },
    DownloadButton: {
        backgroundColor: colors.palette.green22,
        height: 26,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4
    },
    DownloadText: {
        lineHeight: 14.4,
        color: colors.palette.white,
        fontSize: 12
    },
    DownloadSubText: {
        lineHeight: 12,
        color: colors.palette.greyBDB,
        fontSize: 10,
        textAlign: 'center',
        marginTop: 4
    },
    LearnPokerBanner: {
        marginHorizontal: 11,
        marginBottom: 60,
        justifyContent: 'center',
    }
})