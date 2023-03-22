import * as React from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { CustomGradient, CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, GradientText } from '@components'
import { styles } from './current-promotion.styles'

import { convertNumberToCommasKLC, images } from '@utils'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/native'

export interface CurrentPromotionProps {
  containerStyle?: ViewStyle
  title: string
  subTitle?: string
  icon: string
  prize: string
  prizeTitle?: string
  onPress?: () => void
  lottie?: any
}

export const CurrentPromotion: React.FunctionComponent<CurrentPromotionProps> = (props) => {
  const navigation = useNavigation()

  const { containerStyle = {}, title, subTitle, icon, prize, onPress, prizeTitle = '', lottie } = props

  return (
    <CustomTouchableOpacity onPress={onPress}>
      <CustomGradient colors={[colors.palette.grey546, colors.palette.grey546 + '00']} style={{ ...styles.Container, ...containerStyle }}>
        <View style={{ ...styles.InnerContainer }}>
          {lottie ? (
            <CustomLottieView style={styles.LottieImage} source={lottie} autoPlay loop />
          ) : (
            <CustomImage source={{ uri: icon }} height={50} resizeMode="contain" width={50}></CustomImage>
          )}

          <View style={styles.InfoBlock}>
            <CustomText style={styles.Heading} numberOfLines={2}>
              {title}
            </CustomText>
            {subTitle && (
              <CustomText style={styles.SubText} numberOfLines={2}>
                {subTitle}
              </CustomText>
            )}
          </View>

          <View style={styles.prizeBlock}>
            <GradientText style={styles.ValueText}>
              {'\u20B9'} {convertNumberToCommasKLC(prize, true, false)}
            </GradientText>
            <View style={styles.CashItemContainer}>
              <CustomImage source={images['image_small_cup_icon']} style={styles.SmallCup} resizeMode={'contain'} />
              <CustomText style={styles.SubText}>{prizeTitle || 'PRIZE'}</CustomText>
            </View>
          </View>
        </View>
      </CustomGradient>
    </CustomTouchableOpacity>
  )
}
