import React, { memo } from 'react'
import { CustomFastText, Icon } from '@components'
import { styles } from './info-field.styles'
import { StyleProp, View, ViewStyle } from 'react-native'
import { colors } from '@theme'

interface InfoFieldProps {
  fieldName: string
  containerStyle?: StyleProp<ViewStyle>
  showInfoIcon?: boolean
}

export const InfoField = memo((props: InfoFieldProps) => {

  const { fieldName, containerStyle, showInfoIcon = true } = props

  return (
    <View style={[styles.RowAlignedText, containerStyle]} pointerEvents={'none'}>
      <CustomFastText style={styles.CategoryText}>{fieldName}</CustomFastText>
      {showInfoIcon ? <Icon name={'info-icon-big'} color={colors.sideDrawerLabelColorV2} size={10} /> : null}
    </View>
  )
})
