import React, { useRef } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { addCommasToNumber, images } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './withdraw-breakup-modal.style'

type WithdrawBreakupModalProps = {
  isVisible: boolean
  setIsVisible: (status: boolean) => void
  data: Array<{ [info: string]: string | number }>
  onConfirm: () => void
  netPayAmount: string
  withdrawalAmount: number
}

export const WithdrawBreakupModal = (props: WithdrawBreakupModalProps) => {
  const { isVisible, setIsVisible, data, onConfirm, netPayAmount, withdrawalAmount } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const closeModal = useRef(() => {
    setIsVisible(false)
  }).current

  const showModal = useRef(() => {
    setIsVisible(true)
  }).current

  return (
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
          <CustomText style={styles.WithdrawTitle}>Withdrawal Breakup</CustomText>
          <View>
            <CustomText style={styles.WithdrawSubText}>Withdrawal Requested</CustomText>
            <CustomText style={styles.WithdrawAmount}>
              <CustomText style={styles.RupeeText}>{'\u20B9'}</CustomText>
              {addCommasToNumber(withdrawalAmount)}
            </CustomText>
          </View>
          <View style={styles.WithdrawBreakupContainer}>
            {data.map(({ info, value, note }, index) => (
              <>
                <View key={index} style={styles.BreakupRowContainer}>
                  {!!info && <CustomText style={styles.BreakupTitle}>{info}</CustomText>}
                  {!!value && (
                    <CustomText style={styles.BreakupValue}>
                      {value ? '\u20B9' : ''}
                      {value}
                    </CustomText>
                  )}
                </View>
                {note ? (
                  <View style={styles.BreakupNoteContainer}>
                    <CustomText style={styles.BreakupNote}>{note}</CustomText>
                  </View>
                ) : null}
              </>
            ))}
          </View>
          <View style={styles.SeparatorView} />
          <View style={styles.NetAmountContainer}>
            <CustomText style={styles.NetPayAmount}>Net amount to be paid</CustomText>
            <CustomText style={styles.NetPayAmount}>
              {'\u20B9'}
              {netPayAmount || 0}
            </CustomText>
          </View>
          <CustomTouchableOpacity onPress={onConfirm} style={styles.ButtonContainer}>
            <CustomText style={styles.ButtonText}>{'PROCEED'}</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
    </SwipeModal>
  )
}
