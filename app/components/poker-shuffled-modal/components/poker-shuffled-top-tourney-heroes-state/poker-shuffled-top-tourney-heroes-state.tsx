import React from 'react'
import { View, Animated } from 'react-native'

import { getAvatarIcon, images } from '@utils'
import { colors } from '@theme'

import { CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'

import { styles } from './poker-shuffled-top-tourney-heroes-state.styles'
import { useStores } from '@models'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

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
export const PokerShuffledTopTourneyHeroesState = ({ animatedValue }: any) => {

  const store = useStores()

  const { stateHeroes } = store.PokerShuffledStore

  const stats = stateHeroes.tourneyHeroes.map(hero => ({
    key: `rank-${hero.rank}`,
    rank: hero.rank,
    icon: images[getAvatarIcon(hero.avatarId)],
    name: hero.username
  }))

  return (
    <View style={styles.Container} pointerEvents={'none'}>
      <Animated.View style={[styles.BackgroundImage, {
        transform: [{ scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.02, 1] }) }]
      }]}>
        <CustomFastImage
          style={styles.BackgroundImage}
          resizeMode={'cover'}
          source={images.poker_shuffled_background_diamonds}
          tintColor={colors.palette.black50}
        />
      </Animated.View>
      <CustomText style={styles.HeaderText}>TOP {stateHeroes.state?.toUpperCase() || ''}{'\n'}TOURNAMENT HEROES</CustomText>

      <PokerShuffledUnderline icon={'diamond'} color={colors.palette.red891}/>

      <View style={styles.HeroesContainer}>
        {stats.map((item) => (<HeroItem key={item.key} {...item} />))}
      </View>
    </View>
  )
}
