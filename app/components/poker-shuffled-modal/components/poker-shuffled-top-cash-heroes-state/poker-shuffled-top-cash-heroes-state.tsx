import React from 'react'
import { Animated, View } from 'react-native'

import { getAvatarIcon, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-top-cash-heroes-state.styles'

const HeroItem = ({ rank, icon, name }) => {
  return (
    <View style={styles.HeroItemContainer}>
      <CustomText style={styles.HighlightedText}>#{rank}</CustomText>
      <View style={styles.AvatarImageContainer}>
        <CustomFastImage
          style={styles.BackgroundAvatarImage}
          resizeMode={'contain'}
          source={images.poker_shuffled_background_avatar}
          tintColor={colors.palette.red891}
        />
        <CustomFastImage source={icon} style={styles.AvatarImage} />
      </View>
      <CustomText style={styles.NormalText}> {name}</CustomText>

    </View>
  )
}
export const PokerShuffledTopCashHeroesState = ({ animatedValue }: any) => {

  const store = useStores()

  const { stateHeroes } = store.PokerShuffledStore
  const stats = stateHeroes.cashHeroes.map(hero => ({
    key: `rank-${hero.rank}`,
    rank: hero.rank,
    icon: images[getAvatarIcon(hero.avatarId)],
    name: hero.username
  }))

  return (
    <View style={styles.Container} pointerEvents={'none'}>
      <Animated.View pointerEvents={'none'} style={[styles.BackgroundImageContainer, {
        transform: [{
          scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.15, 1] })
        }]
      }]}>
        <CustomFastImage
          style={styles.BackgroundImage}
          resizeMode={'cover'}
          source={images.poker_shuffled_background_clubs}
          tintColor={colors.palette.white48}
        />
      </Animated.View>

      <CustomText style={styles.HeaderText}>TOP {stateHeroes.state?.toUpperCase() || ''}{'\n'}CASH GAME HEROES</CustomText>

      <PokerShuffledUnderline icon={'diamond'} />

      <View style={styles.HeroesContainer}>
        {stats.map((item) => (<HeroItem key={item.key} {...item} />))}
      </View>
    </View>
  )
}
