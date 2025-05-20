import React from 'react'
import { CustomText, CustomTouchableOpacity } from '@components'
import { styles } from '../psl-home.styles'
type TabProps = {
  label: string
  onPress?: () => void
  isSelected: boolean
}

export const PSLTabItem = (props: TabProps): React.JSX.Element => {
  const { label, onPress, isSelected } = props
  return (
    <CustomTouchableOpacity onPress={onPress} style={[styles.TabItem, isSelected ? styles.TabItemSelected : null ]}>
      <CustomText style={[styles.TabText, isSelected ? styles.TabTextSelected : null]}>{label}</CustomText>
    </CustomTouchableOpacity>
  )
}
