import React from 'react'
import { Animated, View } from 'react-native'

import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { AnimatedFastImage, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-summary.styles'

const SummaryItem = ({ title, value }) => {
  if (value) {
    return (
      <View style={styles.StatsItemContainer}>
        <CustomText style={styles.NormalText} numberOfLines={1}>{title}</CustomText>
        <CustomText style={styles.HighlightedText} numberOfLines={1}>{value}</CustomText>
      </View>
    )
  }
  return null
}

export const PokerShuffledSummary = ({ animatedValue }: any) => {

  const store = useStores()

  const { bestRival, favouriteOpponent, bestFriend, careerStatsCash } = store.PokerShuffledStore

  const summaryStats = [
    { key: 'nemesis', title: 'Rival No. 1', value: bestRival.username },
    { key: 'donor', title: 'Favourite Opponent', value: favouriteOpponent.username },
    { key: 'friend', title: 'Friend', value: bestFriend.username },
    { key: 'biggest-pot-won', title: 'Biggest Pot Won', value: `₹${convertNumberToCommasKLC(careerStatsCash?.bestHand?.wonAmount || 0, false, true)}` },
  ]

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'cover'}
        source={images.poker_shuffled_background_hearts}
        tintColor={colors.palette.black60}
      />

      <View style={styles.BackgroundImageContainer}>
        <AnimatedFastImage
          style={[styles.BackgroundAvatarImage, {
            transform: [{
              scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.25, 1] })
            }]
          }]}
          resizeMode={'contain'}
          source={images.poker_shuffled_background_rays_2}
        />
        <Animated.View style={styles.AvatarBackgroundContainer}>
          <View style={styles.AvatarBackground}/>
        </Animated.View>
        <CustomFastImage style={styles.YourRecap} resizeMode={'contain'} source={images.poker_shuffled_your_recap} />
      </View>

      <CustomText style={styles.HeaderText}>SUMMARY</CustomText>

      <PokerShuffledUnderline icon={'heart'}/>

      {summaryStats.map((item) => (<SummaryItem key={item.key} {...item} />))}

    </View>
  )
}
