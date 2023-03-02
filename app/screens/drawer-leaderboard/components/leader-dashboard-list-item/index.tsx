import * as React from 'react'
import { Text, View, Image } from 'react-native'
import { styles } from './leader-dashboard-list.styles'

import { colors } from '@theme'
import { CustomTouchableOpacity, Icon } from '@components'
import GradientBorder from '../../../../components/gradient-border'

type PropsItemsType = {
  name: string
  label: string
  image: () => void
}
interface ItemPropsType {
  tab: PropsItemsType
  onPress: (type: string) => void
}

const BackgroundMask = () => {
  return (
    <View style={styles.OpacityMask}></View>
  )
}

export const LeaderboardDashboardListingItem = (props: ItemPropsType) => {
  const { name, label, image } = props.tab
  const onPress = () => {
    props.onPress(name)
  }
  return (
    <GradientBorder style={styles.Container}>
      <CustomTouchableOpacity onPress={onPress} style={styles.innerContainer}>
        {/* <BackgroundMask/> */}
        {image()}
        <View style={styles.titleContainer}>
          <Text style={styles.Title}>
            {label.toUpperCase()}
            <Text style={styles.subTitle}>{`\nPlay & Earn Now!`}</Text>
          </Text>

          <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={20} />
        </View>
      </CustomTouchableOpacity>
    </GradientBorder>
  )
}
