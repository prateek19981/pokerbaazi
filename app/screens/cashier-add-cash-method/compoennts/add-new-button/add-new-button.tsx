import React from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'

import AddCardIcon from '../../assets/add-card.svg'

import { makeStyles } from './add-new-button.styles'

interface AddNewButtonProps {
  onPress: () => void
  title: string
  subTitle: string
}

export const AddNewButton: React.FunctionComponent<AddNewButtonProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onPress = () => {}, title = '', subTitle = '' } = props
  return (
    <CustomTouchableOpacity onPress={onPress} style={styles.AddNewCardContainer}>
      <View style={styles.AddNewCardWrapper}>
        <View style={styles.AddCardIconContainer}>
          <AddCardIcon fill={isDark ? colors.palette.white : colors.palette.blue04} height={12} width={12} />
        </View>
        <View style={styles.Flex}>
          <CustomText style={styles.AddNewCardTittleText}>{title}</CustomText>
          <CustomText style={styles.AddNewCardDescriptionText}>{subTitle}</CustomText>
        </View>
      </View>
    </CustomTouchableOpacity>
  )
}
