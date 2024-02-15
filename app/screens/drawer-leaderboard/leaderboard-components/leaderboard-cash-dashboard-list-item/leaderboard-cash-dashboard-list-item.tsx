import * as React from 'react'
import { styles } from './leaderboard-cash-dashboard-list-item.styles'
import { ColorValue } from 'react-native'

import { CustomFastText, CustomImage, CustomTouchableOpacity, GradientBorder } from '@components'
import { images } from '@utils'

type PropsItemsType = {
  name: string
  label: string
  image?: string
  borderColor?: string
}
interface ItemPropsType {
  tab: PropsItemsType
  onPress: (name: string) => void
}

const getBorderGradient = (color: ColorValue) => {
  return [color, '#00000000', color]
}

export const CashLeaderboardDashboardListingItem = (props: ItemPropsType) => {
  const { name, label, image, borderColor } = props.tab
  const onPress = () => {
    props.onPress(name)
  }
  return (
    <GradientBorder style={styles.Container} gradient={getBorderGradient(borderColor)}>
      <CustomTouchableOpacity onPress={onPress} style={styles.InnerContainer}>
        <CustomImage source={images[image]} height={120} width={120} />
        <CustomFastText style={styles.Title}>{label}</CustomFastText>
      </CustomTouchableOpacity>
    </GradientBorder>
  )
}
