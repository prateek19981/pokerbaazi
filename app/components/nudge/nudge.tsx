import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { images } from '@utils'
import { colors, Icon, useTheme } from '@theme'

import { CustomImage } from '../custom-image'

import { makeStyles } from './nudge.style'

interface NudgeProps {
  icon?: string,
  title: string,
  description: string,
  actionText: string,
  onAction: () => void
  onClose: () => void
}

export const Nudge: React.FunctionComponent<NudgeProps> = (props) => {
  const { title, description, actionText, onAction, onClose, icon } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.NudgeContainer}>
      <View style={styles.NudgeWrapper}>
        <View style={styles.CenteredRow}>
          <CustomImage source={images[icon || 'image_payment_nudge_icon']} style={styles.NudgeImage}/>
        </View>
        <View style={styles.NudgeTextContainer}>
          <Text style={styles.PaymentNudgeTitle}>{title}</Text>
          <Text style={styles.PaymentNudgeDesc}>{description}</Text>
        </View>
        <View style={styles.CenteredRow}>
          <TouchableOpacity onPress={onAction} style={styles.RetryButtonContainer}>
            <Text style={styles.RetryButtonText}>{actionText}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.CloseIcon} onPress={onClose}>
            <Icon name={'header-cross'} size={12} color={colors.palette.greyA2} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}
