import React from 'react'
import { View } from 'react-native'

import { images, TouchableWithoutFeedback } from '@utils'
import { useTheme } from '@theme'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'
import { PaymentNudgeTimer } from './payment-nudge-timer'
import { makeStyles } from './nudge.style'

interface NudgeProps {
  icon?: string,
  title: string,
  description: string,
  actionText: string,
  onAction: () => void
  onClose: () => void
  containerStyle?: any
  showDismissIcon?: boolean
  actionTextStyle?: any
  paymentStatus: string
}

enum PAYMENT_STATUS {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed'
}
export const Nudge: React.FunctionComponent<NudgeProps> = (props) => {
  const { title, description, actionText, onAction, onClose, icon, containerStyle, paymentStatus, /* actionTextStyle */showDismissIcon = true } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity style={[styles.NudgeContainer, containerStyle]} onPress={onAction} activeOpacity={1}>
      <View style={styles.NudgeWrapper}>
        <View style={styles.CenteredRow}>
          <CustomImage source={images[icon || 'image_payment_nudge_icon']} style={styles.NudgeImage}/>
        </View>
        <View style={styles.NudgeTextContainer}>
          <CustomText style={styles.PaymentNudgeTitle}>{title}</CustomText>
          <CustomText style={styles.PaymentNudgeDesc}>{description}</CustomText>
        </View>
        <View style={styles.CenteredRow}>
          <View style={styles.RetryButtonContainer}>
            {(paymentStatus === PAYMENT_STATUS.PENDING || paymentStatus === '') && <PaymentNudgeTimer/>}
            {paymentStatus === PAYMENT_STATUS.FAILED && <CustomText style={styles.RetryButtonText}>{actionText}</CustomText>}
          </View>
          { showDismissIcon
            ? <CustomTouchableOpacity style={styles.CloseIcon} onPress={onClose}>
                <Icon name={'header-cross'} size={12} color={colors.palette.greyA2} />
              </CustomTouchableOpacity>
            : null
          }
        </View>
      </View>
    </CustomTouchableOpacity>
  )
}
