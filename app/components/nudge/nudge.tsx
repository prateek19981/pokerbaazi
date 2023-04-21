import React from 'react'
import { View } from 'react-native'

import { images } from '@utils'
import { useTheme } from '@theme'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'
import { PaymentNudgeTimer } from './payment-nudge-timer'
import { makeStyles } from './nudge.style'
import { CustomShimmerPlaceholder } from '../custom-shimmer-placeholder'

interface NudgeProps {
  icon?: string
  title: string
  description: string
  actionText: string
  onAction: () => void
  onClose: () => void
  containerStyle?: any
  showDismissIcon?: boolean
  actionTextStyle?: any
  paymentStatus?: string
  showTimer?: boolean
  showActionText?: boolean
}

enum PAYMENT_STATUS {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed',
}

const NudgeTimerPlaceholder = ({ styles }) => {
  return <CustomShimmerPlaceholder style={styles.NudgeTimerPlaceholder} />
}

const NudgeLoader = ({ styles }) => {
  return (
    <View style={[styles.NudgeWrapper, styles.NudgeWrapperPlaceholder]}>
      <View style={styles.NudgeWrapperPlaceholder}>
        <View style={styles.CenteredRow}>
          <CustomShimmerPlaceholder style={styles.NudgeImage} />
        </View>
        <View style={styles.NudgeTextContainerPlaceholder}>
          <CustomShimmerPlaceholder style={styles.NudgeTitlePlaceholder} />
          <CustomShimmerPlaceholder style={styles.NudgeDescPlaceholder} />
        </View>
      </View>
      <NudgeTimerPlaceholder styles={styles} />
    </View>
  )
}

export const Nudge: React.FunctionComponent<NudgeProps> = (props) => {
  const {
    title,
    description,
    actionText,
    onAction,
    onClose,
    icon,
    containerStyle,
    paymentStatus,
    showDismissIcon = true,
    showActionText = true,
    showTimer = true,
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity style={[styles.NudgeContainer, containerStyle]} onPress={title && onAction} activeOpacity={1}>
      {title && showTimer ? (
        <View style={styles.NudgeWrapper}>
          <View style={styles.CenteredRow}>
            <CustomImage source={images[icon || 'image_payment_nudge_icon']} style={styles.NudgeImage} />
          </View>
          <View style={styles.NudgeTextContainer}>
            <CustomText style={styles.PaymentNudgeTitle}>{title}</CustomText>
            <CustomText style={styles.PaymentNudgeDesc}>{description}</CustomText>
          </View>
          <View style={styles.CenteredRow}>
            <View style={styles.RetryButtonContainer}>
              {paymentStatus === PAYMENT_STATUS.PENDING || paymentStatus === '' ? <PaymentNudgeTimer /> : null}
              {(paymentStatus === PAYMENT_STATUS.FAILED || showActionText) && (
                <CustomTouchableOpacity onPress={onAction} activeOpacity={0.8}>
                  <CustomText style={styles.RetryButtonText}>{actionText}</CustomText>
                </CustomTouchableOpacity>
              )}
            </View>
            {showDismissIcon ? (
              <CustomTouchableOpacity style={styles.CloseIcon} onPress={onClose}>
                <Icon name={'header-cross'} size={12} color={colors.palette.greyA2} />
              </CustomTouchableOpacity>
            ) : null}
          </View>
        </View>
      ) : (
        <NudgeLoader styles={styles} />
      )}
    </CustomTouchableOpacity>
  )
}
