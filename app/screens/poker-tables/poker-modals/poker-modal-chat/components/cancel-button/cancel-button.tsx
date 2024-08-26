import React, { memo } from 'react'
import { View } from 'react-native'
import { CustomText, CustomTouchableOpacity } from '@components'

import { styles } from './cancel-button.style'

export interface CancelButtonProps {
  onPress: FunctionType
}

export const CancelButton = memo((props: CancelButtonProps) => {
  const { onPress } = props

  return (
    <View style={styles.ChatPhrasesFooterWrapper}>
      <CustomTouchableOpacity onPress={onPress} style={styles.ChatPhrasesFooterContainer} activeOpacity={0.9}>
        <CustomText style={styles.ChatPhrasesFooterText}>Cancel</CustomText>
      </CustomTouchableOpacity>
    </View>
  )
})
