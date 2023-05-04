import * as React from 'react'
import { Text, View } from 'react-native'
import { styles } from './index.styles'
import { colors } from '@theme'
import { CustomTouchableOpacity, Icon, CustomGradient, CustomImage } from '@components'
import GradientBorder from '../../../../components/gradient-border'
import { images } from '@utils'

type PropsItemsType = {
  name: string
  label: string
  stake: string
  borderColor: string
  gradient: string[]
  image: string
}
interface ItemPropsType {
  tab: PropsItemsType
  onPress(): void
  filteredStakes?: string[]
}

const getBorderGradient = (color) => {
  return [color, '#00000000', color]
}

export const StakeSelectionListingItem = (props: ItemPropsType) => {
  const { name, label, stake, borderColor, gradient, image } = props.tab
  return (
    <GradientBorder style={styles.Container} gradient={getBorderGradient(borderColor)}>
      <CustomGradient colors={gradient} useAngle={true} angle={90} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.InnerGradient}>
        <CustomTouchableOpacity onPress={props.onPress} style={styles.innerContainer}>
          <CustomImage source={images[image]} height={50} width={60} resizeMode='contain'/>
          <View style={styles.titleContainer}>
            <Text style={styles.Title}>
              {label}
              <Text style={styles.subTitle}>{`\nStakes - ${props.filteredStakes[name] || stake}`}</Text>
            </Text>

            <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={20} />
          </View>
        </CustomTouchableOpacity>
      </CustomGradient>
    </GradientBorder>
  )
}
