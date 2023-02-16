import * as React from 'react'
import { Text, View, Image } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { styles } from './index.styles'

import { CustomImage, CustomTouchableOpacity, Icon } from '@components'
import GradientBorder from '../../../../components/gradient-border'
import { images } from '@utils'

type PropsItemsType = {
  name: string
  label: string
  image?: string
}
interface ItemPropsType {
  tab: PropsItemsType
  onPress: (type: string) => void
  gradient?: string[]
}

export const CashLeaderboardDashboardListingItem = (props: ItemPropsType) => {
  const { name, label, image } = props.tab
  const onPress = () => {
    props.onPress(name)
  }

  return (
    <GradientBorder style={styles.Container} gradient={props.gradient}>
      <CustomTouchableOpacity onPress={onPress} style={styles.innerContainer}>
        <CustomImage source={images[image]} style={{ height: 120, width: 120 }} />
        <Text style={styles.Title}>{label}</Text>
      </CustomTouchableOpacity>
    </GradientBorder>
  )
}
