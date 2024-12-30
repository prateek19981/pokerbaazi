import { CustomFastText, CustomImage, CustomText, CustomView } from '@components'
import React from 'react'
import { ViewStyle } from 'react-native'

import { GAME_ID, GameVariantColorPresets, GameVariants } from '../../constants/games.contants'
import { useTheme } from '@theme'
import { makeStyles } from './pt-game-type-badge.styles'
import { images } from '@utils'

export const PTGameTypeBadge = React.memo(({ gameId = 1, subTypeKey = '', containerStyle = {} }: { gameId: GAME_ID; subTypeKey?: string; containerStyle?: ViewStyle }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  return (
    <CustomView style={containerStyle}>
      {subTypeKey === 'all_in_fold'
        ? (
          <CustomImage source={images.image_aof_tag} style={styles.AofTag} resizeMode="stretch" />
        )
        : subTypeKey === 'zoom'
          ? (
            <CustomView style={styles.ZoomBadge}>
              <CustomFastText style={styles.GameTypeBadgeText}>SWITCH</CustomFastText>
            </CustomView>
          )
          : subTypeKey === 'ofc'
            ? (
              <CustomView style={styles.StakeContainer}>
                <CustomText style={styles.OfcRewardsStakeText}>{'OFP'}</CustomText>
              </CustomView>
            )
            : (
              <CustomView
                style={[
                  styles.GameTypeBadge,
                  GameVariantColorPresets[gameId],
                  gameId === GAME_ID.SUPER_HOLD_EM && styles.GameTypeBadgeSuperHoldem
                ]}
              >
                <CustomText style={styles.GameTypeBadgeText}>{GameVariants[gameId] || GameVariants[1]}</CustomText>
              </CustomView>
            )}
    </CustomView>
  )
})
