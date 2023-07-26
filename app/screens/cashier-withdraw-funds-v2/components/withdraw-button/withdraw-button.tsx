import { CustomText, CustomTouchableOpacity, Icon } from '@components';
import { useTheme } from '@theme';
import React from 'react'
import { View } from "react-native";
import LinearGradient from 'react-native-linear-gradient';
import { makeStyles } from './withdraw-button.styles';


export const WithdrawButton = (props) => {
    const { withdrawType, note, WithdrawTypeIcon, withdrawFeeType, containerStyle, disabled, onPress } = props
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    return (
        <View style={containerStyle}>
            {disabled || withdrawType == 'Normal Withdrawal' ? 
            <View style={[styles.WithdrawFeeTypeContainer, disabled? styles.BackgroundColorDisabled: {backgroundColor: colors.palette.white}]}>
                <CustomText style={disabled? styles.WithdrawFeeTypeDisabled: styles.WithdrawFeeNormalEnabled}>{withdrawFeeType}</CustomText>
            </View> 
            : <LinearGradient angle={47} colors={["#FED85C", "#F0AA0C"]} style={[styles.WithdrawFeeTypeContainer, styles.BackgroundColorEnabled]}>
                <CustomText style={styles.WithdrawFeeTypeEnabled}>{withdrawFeeType}</CustomText>
            </LinearGradient>
            }   
            <CustomTouchableOpacity style={[styles.WithdrawalButton, disabled ? styles.BorderStyleDisabled : styles.BackgroundColorEnabled]} onPress={onPress} disabled={disabled} >
                <View>
                    <CustomText style={disabled? styles.WithdrawTypeDisabled: styles.WithdrawTypeEnabled}>{withdrawType}</CustomText>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <WithdrawTypeIcon color={colors.palette.gre7A7} style={{opacity: disabled? 0.75: 1}} />
                        <CustomText style={disabled? styles.WithdrawNoteDisabled: styles.WithdrawNoteEnabled}>{note}</CustomText>
                    </View>
                </View>
                <Icon name={'ios-arrow-forward'} color={colors.palette.gre7A7} size={14} />
            </CustomTouchableOpacity>
        </View>
    )
}