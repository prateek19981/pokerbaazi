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
  showDashLine:boolean
}
const DashLine = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.DashContainer}>
      {Array(50).fill(0).map((_, i) => <View key={`dash-${i}`} style={styles.Dash}/>)}
    </View>
  )
}
export const AddNewButton: React.FunctionComponent<AddNewButtonProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onPress = () => {}, title = '', subTitle = '', showDashLine = false } = props
  return (
    <>
      {showDashLine ? <DashLine /> : null}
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
    </>
  )
}
