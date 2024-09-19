import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import React from 'react'
import { CustomText, CustomTouchableOpacity, CustomView } from '../custom-native-components'

import ErrorInfoIcon from './assets/error-info-icon.svg'
import { useTheme } from '@theme'
import { makeStyles } from './transactions-cta-modal.styles'

export const TransactionCtaModal = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    isVisible,
    closeModal,
    message,
    onCancel,
    cancelText,
    onProceed,
    proceedText,
    debounceDelay = 500
  } = props

  return (
    <SwipeModal
      isVisible={isVisible}
      onBackdropPress={closeModal}
      onModalHide={closeModal}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      <CustomView style={styles.ErrorInfoContainer}>
        <CustomView style={styles.Dragger} />
        <ErrorInfoIcon />
        <CustomText style={styles.ErrorInfoMessage}>{message}</CustomText>
        <CustomView style={styles.BottomCTAContainer}>
          {!!cancelText && <CustomTouchableOpacity style={styles.InvoiceButton} onPress={onCancel}>
            <CustomText style={styles.InvoiceText}>{cancelText}</CustomText>
          </CustomTouchableOpacity>}
          <CustomTouchableOpacity style={styles.RepeatButton} onPress={onProceed} debounceDelay={debounceDelay}>
            <CustomText style={styles.RepeatText}>{proceedText}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
}
