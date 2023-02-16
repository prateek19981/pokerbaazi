import * as React from 'react'
import { Text, View, Image } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { styles } from './leader-dashboard-list.styles'

import SmallCupIcon from '../../assets/money_1.svg'
import { colors } from '@theme'
import { CustomTouchableOpacity, Icon } from '@components'
import GradientBorder from '../../../../components/gradient-border'

type PropsItemsType = {
  name: string
  label: string
  image: Function
}
interface ItemPropsType {
  tab: PropsItemsType
  onPress: (type: string) => void
}

export const LeaderboardDashboardListingItem = (props: ItemPropsType) => {
  const { name, label, image } = props.tab
  const onPress = () => {
    props.onPress(name)
  }
  return (
    <GradientBorder style={styles.Container}>
      <CustomTouchableOpacity onPress={onPress} style={styles.innerContainer}>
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
