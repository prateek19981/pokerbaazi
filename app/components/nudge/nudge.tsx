import React from 'react'
import { View } from 'react-native'

import { images } from '@utils'
import { useTheme } from '@theme'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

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
}

export const Nudge: React.FunctionComponent<NudgeProps> = (props) => {
  const { title, description, actionText, onAction, onClose, icon, containerStyle, showDismissIcon = true } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity style={[styles.NudgeContainer, containerStyle]} onPress={onAction} activeOpacity={0.9}>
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
            <CustomText style={styles.RetryButtonText}>{actionText}</CustomText>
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
