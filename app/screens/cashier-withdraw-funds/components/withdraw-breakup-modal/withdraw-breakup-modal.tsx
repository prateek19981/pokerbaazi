import React,{useRef} from 'react'
import {View, Text} from 'react-native'

import { CustomImage, CustomTouchableOpacity, SwipeModal } from '@components'
import { addCommasToNumber, images } from '@utils'
import { useTheme,  } from '@theme'
import {makeStyles} from './withdraw-breakup-modal.style'

type WithdrawBreakupModalProps = {
    isVisible: boolean
    setIsVisible: (status: boolean) => void
    data: Array<{[info: string]: string | number}>
    onConfirm: () => void
    netPayAmount: string | number
    withdrawalAmount: number
}

export const WithdrawBreakupModal = (props: WithdrawBreakupModalProps) => {
    const {isVisible, setIsVisible, data, onConfirm, netPayAmount, withdrawalAmount} = props
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const closeModal = useRef(() => {
        setIsVisible(false)
    }).current

    const showModal = useRef(() => {
        setIsVisible(true)
    }).current

    return(
        <SwipeModal
        onBackdropPress={closeModal}
        onModalHide={closeModal}
        showHeader={false}
        animationOffset={-350}
        isVisible={isVisible}
        onModalShow={showModal}
        inOutAnimation={'slide'}
        slideDirection={'top'}
        >
            <View>
                <View style={styles.ModalIconContainer}>
                    <CustomImage source={images['withdraw_icon']} style={styles.ModalIcon} />
                    <CustomTouchableOpacity onPress={closeModal} style={styles.CloseIconContainer}>
                        <CustomImage source={images['close_icon']} style={styles.CancelIcon} />
                    </CustomTouchableOpacity>
                </View>
                <View style={styles.WithdrawTitleContainer}>
                    <Text style={styles.WithdrawTitle}>
                        Withdrawal Breakup
                    </Text>
                    <View>
                        <Text style={styles.WithdrawSubText}>
                            Withdrawal Requested
                        </Text>
                        <Text style={styles.WithdrawAmount}>
                            <Text style={styles.RupeeText} >{'\u20B9'}</Text>{addCommasToNumber(withdrawalAmount)}
                        </Text>
                    </View>
                    <View style={styles.WithdrawBreakupContainer}>
                        {data.map(({ info, value }, index) => (
                            <View key={index} style={styles.BreakupRowContainer}>
                                {!!info && <Text style={styles.BreakupTitle}>{info}</Text>}
                                {!!value && <Text style={styles.BreakupValue}>{value? '\u20B9' : ''}{value}</Text>}
                            </View>
                        ))}
                    </View>
                    <View style={styles.SeparatorView} />
                    <View style={styles.NetAmountContainer}>
                        <Text style={styles.NetPayAmount}>Net amount to be paid</Text>
                        <Text style={styles.NetPayAmount}>{'\u20B9'}{(netPayAmount || 0)}</Text>
                    </View>
                    <CustomTouchableOpacity onPress={onConfirm} style={styles.ButtonContainer}>
                            <Text style={styles.ButtonText}>{'PROCEED'}</Text>
                    </CustomTouchableOpacity>
                </View>
            </View>
        </SwipeModal>
    )
}