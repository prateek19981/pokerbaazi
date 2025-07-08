import { CustomImage } from '@components'
import React, { FC } from 'react'
import { styles } from './players-left-badge.styles'
import Reanimated, { AnimatedStyle } from 'react-native-reanimated'
import { getImage, getOFCFantasyCountImage, OFCFantasyLettersType } from '@assets'
import { ViewStyle } from 'react-native'

interface IPlayersLeftBadgeProps {
  playersLeft: number
  animatedStyle: AnimatedStyle<ViewStyle>
}

export const PlayersLeftBadge: FC<IPlayersLeftBadgeProps> = (props) => {
  const { playersLeft = 0, animatedStyle } = props

  return (
    <Reanimated.View pointerEvents="none" style={[styles.Container, animatedStyle]}>
      <CustomImage
        contentFit={'contain'}
        source={getOFCFantasyCountImage(String(playersLeft) as OFCFantasyLettersType)}
        style={styles.PlayersLeftValueBadge}
      />
      <CustomImage
        contentFit={'contain'}
        source={getImage('players_left_badge')}
        style={styles.PlayersLeftBadge}
      />
    </Reanimated.View>
  )
}
