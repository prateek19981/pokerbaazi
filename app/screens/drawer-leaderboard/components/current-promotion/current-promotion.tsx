import * as React from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { CustomGradient, CustomImage, CustomText, CustomTouchableOpacity, GradientText } from '@components'
import { styles } from './current-promotion.styles'

import { images } from '@utils'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/native'

export interface CurrentPromotionProps {
  styles?: StyleProp<ViewStyle>
}

export const CurrentPromotion: React.FunctionComponent<CurrentPromotionProps> = (props) => {

  const navigation = useNavigation()

  const onPress = () => {
    navigation.navigate('Leaderboards', {
      screen: 'Cash',
    })
  }

  return (
    <CustomTouchableOpacity onPress={onPress}>
    <CustomGradient colors={[colors.palette.grey546, colors.palette.grey546 + '00']} style={styles.Container}>
      <View style={styles.InnerContainer}>
        <CustomImage source={images['image-leaderboard-treasure']} height={80} resizeMode="contain" width={60}></CustomImage>

        <View style={styles.InfoBlock}>
          <CustomText style={styles.Heading} numberOfLines={2}>
            {'CASH SMASH'}
          </CustomText>
          <CustomText style={styles.SubText} numberOfLines={2}>
            {'Play & Earn Now!'}
          </CustomText>
        </View>

        <View style={styles.prizeBlock}>
          <GradientText style={styles.ValueText}>{'\u20B9'} 3.5 Cr</GradientText>
          <View style={styles.CashItemContainer}>
            <CustomImage source={images['image_small_cup_icon']} style={styles.SmallCup} resizeMode={'contain'} />
            <CustomText style={styles.SubText}>{'PRIZE'}</CustomText>
          </View>
        </View>
      </View>
    </CustomGradient>
    </CustomTouchableOpacity>
  )
}
