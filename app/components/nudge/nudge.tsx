import React from 'react'
import { Text, View } from 'react-native'

import { images } from '@utils'
import { Icon, useTheme } from '@theme'

import { CustomImage } from '../custom-image'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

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
          <Text style={styles.PaymentNudgeTitle}>{title}</Text>
          <Text style={styles.PaymentNudgeDesc}>{description}</Text>
        </View>
        <View style={styles.CenteredRow}>
          <View style={styles.RetryButtonContainer}>
            <Text style={styles.RetryButtonText}>{actionText}</Text>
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
