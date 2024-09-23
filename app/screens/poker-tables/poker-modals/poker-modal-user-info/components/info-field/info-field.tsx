import React, { memo } from 'react'
import { CustomFastText, Icon } from '@components'
import { styles } from './info-field.styles'
import { View } from 'react-native'
import { colors } from '@theme'

interface InfoFieldProps {
  fieldName: string
  containerStyle?: any
  showInfoIcon?: boolean
}

export const InfoField = memo((props: InfoFieldProps) => {

  const { fieldName, containerStyle, showInfoIcon = true } = props

  return (
    <View style={[styles.RowAlignedText, containerStyle]} pointerEvents={'none'}>
      <CustomFastText style={styles.CategoryText}>{fieldName}</CustomFastText>
      {showInfoIcon ? <Icon name={'info-icon-big'} color={colors.palette.grey9A} size={10} /> : null}
    </View>
  )
})
