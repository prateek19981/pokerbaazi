import React from 'react'
import { convertNumberToCommasKLC, images } from '@utils'
import { View } from 'react-native'
import { GameTileProps } from '../../types'
import { styles } from './game-tile.styles'
import { CustomImage, CustomShadowedView, CustomShimmerPlaceholder, CustomText, CustomTouchableOpacity, ShimmerType } from '@components'
import { GAME_TILES } from '@constants'

export const GameTile: React.FC<GameTileProps> = ({
  id,
  title,
  image,
  subtitle,
  winnings,
  primaryColor,
  secondaryColor,
  isLoading,
  onPress,
  isAnyLeaderboardActive,
}) => {
  if (isLoading) {
    return <CustomShimmerPlaceholder style={styles.Container} shimmerType={ShimmerType.SHIMMER} />
  }

  return (
    <CustomShadowedView>
      <CustomTouchableOpacity
        style={[styles.Container, { backgroundColor: secondaryColor }]}
        onPress={onPress}
        disabled={id !== GAME_TILES.LEADERBOARDS && !isAnyLeaderboardActive}
      >
        <View style={styles.LeftContainer}>
          <CustomText style={[styles.Title, { color: primaryColor }]}>{title}</CustomText>
          <View style={styles.LifetimeWinnings}>
            {(!isAnyLeaderboardActive || id === GAME_TILES.LEADERBOARDS) && (
              <CustomText style={[styles.Subtitle, { color: primaryColor }]}>{subtitle}</CustomText>
            )}
            {(id === GAME_TILES.LEADERBOARDS) && (
              <View style={styles.Winnings}>
                <CustomImage style={styles.CashIcon} source={images.image_cash} />
                <CustomText style={styles.WinningText}>{convertNumberToCommasKLC(winnings, false, true)}</CustomText>
              </View>
            )}
          </View>
        </View>
        <CustomImage style={styles.Image} source={image} resizeMode={'stretch'} />
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}
