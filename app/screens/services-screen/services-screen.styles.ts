import { StyleSheet, Platform, StatusBar} from 'react-native'

export const color = {
    PURPLE_F0: '#F0EFF4',
    GREY_AD: '#ADADAD',
    WHITE: '#ffffff',
    BLACK: '#000000',
}


export const styles = StyleSheet.create({
    conteiner: {
        flex: 1,
        backgroundColor: color.PURPLE_F0,
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0
    },
    LottieWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 200
    },
    subTitle: {
        fontSize: 14,
        marginLeft: 10,
        marginRight: 10,
        color: color.GREY_AD,
    },
})