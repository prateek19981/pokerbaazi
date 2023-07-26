import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
    WithdrawalButton: {
        marginTop: 5,
        // backgroundColor: isDark ? colors.palette.green04 : colors.palette.green0F,
        borderRadius: 8,
        paddingVertical: 16,
        // marginHorizontal: 8,
        // width: '50%',
        flexDirection: 'row',
        paddingLeft: 11,
        paddingRight: 9,
        alignItems: 'center',
        justifyContent: 'space-between'
    } as ViewStyle,

    WithdrawFeeTypeContainer: {
        position: 'absolute', 
        left: 11, 
        // top: -5,
        zIndex: 2, 
        borderRadius: 4, 
        // backgroundColor: false ? colors.palette.gre7A7 : colors.palette.green0F, 
        paddingHorizontal: 6, 
        paddingTop: 1, 
        paddingBottom: 2
    } as ViewStyle,

    BackgroundColorDisabled: {
        backgroundColor: colors.palette.gre7A7
    },
    BackgroundColorEnabled: {
        backgroundColor: colors.palette.green0F
    },
    BorderStyleDisabled: {
        borderColor: colors.palette.gre7A7,
        borderWidth: 1,
    },
    WithdrawTypeDisabled: {
        fontSize: 13, 
        fontWeight: '500',
        color: colors.palette.gre7A7
    },
    WithdrawTypeEnabled: {
        fontSize: 13, 
        fontWeight: '500',
        color: colors.palette.white
    },
    WithdrawNoteDisabled: {
        color: colors.palette.gre7A7, 
        fontSize: 10, 
        fontWeight: '400',
        marginLeft: 2
    },
    WithdrawNoteEnabled: {
        color: colors.palette.greyBDB, 
        fontSize: 10, 
        fontWeight: '400',
        marginLeft: 2
    },
    WithdrawFeeTypeEnabled: {
        fontSize: 8,
        fontFamily: fonts.semibold,
        color: '#45320B'
    },
    WithdrawFeeTypeDisabled: {
        fontSize: 8,
        fontFamily: fonts.semibold,
        color: colors.palette.greyBDB
    },
    WithdrawFeeNormalEnabled: {
        fontSize: 8,
        fontFamily: fonts.semibold,
        color: colors.palette.black212
    },

})
