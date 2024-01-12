import React from 'react'
import { convertNumberToCommasKLC, images } from '@utils'
import { TouchableOpacity, View } from 'react-native'
import { GameTileProps } from '../../types'
import { styles } from './game-tile.styles'
import { CustomImage, CustomShimmerPlaceholder, CustomText, ShimmerType } from '@components'
import { colors } from '@theme'

export const GameTile: React.FC<GameTileProps> = ({
  title,
  image,
  subtitle,
  winnings,
  primaryColor,
  secondaryColor,
  isLoading,
  onPress,
}) => {
  if (isLoading) {
    return <CustomShimmerPlaceholder style={styles.Container} shimmerType={ShimmerType.SHIMMER} />
  }

  return (
    <TouchableOpacity activeOpacity={0.7} style={[styles.Container, { backgroundColor: secondaryColor }]} onPress={onPress}>
      <View style={styles.LeftContainer}>
        <CustomText style={[styles.Title, { color: primaryColor }]}>{title}</CustomText>
        {!!subtitle && (
          <View style={styles.LifetimeWinnings}>
            <CustomText style={[styles.Subtitle, { color: primaryColor }]}>{subtitle}</CustomText>
            <View style={styles.Winnings}>
              <CustomImage style={styles.CashIcon} source={images.image_cash} />
              <CustomText style={styles.WinningText}>{convertNumberToCommasKLC(winnings, false, true)}</CustomText>
            </View>
          </View>
        )}
      </View>
      <CustomImage style={styles.Image} source={image} resizeMode={'stretch'} />
    </TouchableOpacity>
  )
}
