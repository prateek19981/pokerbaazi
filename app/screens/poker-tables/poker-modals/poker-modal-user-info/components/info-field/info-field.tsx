import React, { memo } from 'react'
import { InfoFieldProps } from './info-field.props'
import { CustomFastText, Icon } from '@components'
import { styles } from './info-field.styles'
import { View } from 'react-native'
import { colors } from '@theme'

export const InfoField = memo((props: InfoFieldProps) => {

  const { fieldName, containerStyle } = props

  return (
    <View style={[styles.RowAlignedText, containerStyle]} pointerEvents={'none'}>
      <CustomFastText style={styles.CategoryText}>{fieldName}</CustomFastText>
      <Icon name={'info-icon-big'} color={colors.palette.grey9A} size={10} />
    </View>
  )
})
