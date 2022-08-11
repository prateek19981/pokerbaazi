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
}

export const Nudge: React.FunctionComponent<NudgeProps> = (props) => {
  const { title, description, actionText, onAction, onClose, icon, containerStyle } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={[styles.NudgeContainer, containerStyle]}>
      <View style={styles.NudgeWrapper}>
        <View style={styles.CenteredRow}>
          <CustomImage source={images[icon || 'image_payment_nudge_icon']} style={styles.NudgeImage}/>
        </View>
        <View style={styles.NudgeTextContainer}>
          <Text style={styles.PaymentNudgeTitle}>{title}</Text>
          <Text style={styles.PaymentNudgeDesc}>{description}</Text>
        </View>
        <View style={styles.CenteredRow}>
          <CustomTouchableOpacity onPress={onAction} style={styles.RetryButtonContainer}>
            <Text style={styles.RetryButtonText}>{actionText}</Text>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.CloseIcon} onPress={onClose}>
            <Icon name={'header-cross'} size={12} color={colors.palette.greyA2} />
          </CustomTouchableOpacity>
        </View>
      </View>
    </View>
  )
}
