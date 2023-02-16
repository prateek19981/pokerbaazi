import * as React from 'react'
import { Text, View, Image } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { styles } from './index.styles'

import SmallCupIcon from '../../assets/money_1.svg'
import { colors } from '@theme'
import { CustomTouchableOpacity, Icon } from '@components'
import GradientBorder from '../../../../components/gradient-border'
import { CustomGradient } from '@components'

type PropsItemsType = {
  name: string
  label: string
  stake: string
  borderColor: string
  gradient: string[]
  image: Function
}
interface ItemPropsType {
  tab: PropsItemsType
  onPress(): void
}

const getBorderGradient = (color) => {
  return [color, '#00000000', color]
}

export const StakeSelectionListingItem = (props: ItemPropsType) => {
  const { label, stake, borderColor, gradient, image } = props.tab
  return (
    <GradientBorder style={styles.Container} gradient={getBorderGradient(borderColor)}>
      <CustomGradient
        colors={gradient}
        // style={styles.innerContainer}
        useAngle={true}
        angle={80}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <CustomTouchableOpacity onPress={props.onPress} style={styles.innerContainer}>
          {image()}
          <View style={styles.titleContainer}>
            <Text style={styles.Title}>
              {label}
              <Text style={styles.subTitle}>{`\n${stake}`}</Text>
            </Text>

            <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={20} />
          </View>
        </CustomTouchableOpacity>
      </CustomGradient>
    </GradientBorder>
  )
}
