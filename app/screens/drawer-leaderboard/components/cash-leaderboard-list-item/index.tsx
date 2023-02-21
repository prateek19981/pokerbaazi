import * as React from 'react'
import { Text } from 'react-native'
import { styles } from './index.styles'

import { CustomImage, CustomTouchableOpacity, Icon } from '@components'
import GradientBorder from '../../../../components/gradient-border'
import { images } from '@utils'

type PropsItemsType = {
  name: string
  label: string
  image?: string
  borderColor?: string
}
interface ItemPropsType {
  tab: PropsItemsType
  onPress: (type: string) => void
}

const getBorderGradient = (color) => {
  return [color, '#00000000', color]
}

export const CashLeaderboardDashboardListingItem = (props: ItemPropsType) => {
  const { name, label, image, borderColor } = props.tab
  const onPress = () => {
    props.onPress(name)
  }

  return (
    <GradientBorder style={styles.Container} gradient={getBorderGradient(borderColor)}>
      <CustomTouchableOpacity onPress={onPress} style={styles.innerContainer}>
        <CustomImage source={images[image]} style={{ height: 120, width: 120 }} />
        <Text style={styles.Title}>{label}</Text>
      </CustomTouchableOpacity>
    </GradientBorder>
  )
}
