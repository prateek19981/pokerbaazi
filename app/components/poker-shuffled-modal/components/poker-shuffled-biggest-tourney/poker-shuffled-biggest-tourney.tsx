import React from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, images, formatDate } from '@utils'
import { useStores } from '@models'

import { AnimatedFastImage, CustomImageBackground, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'

import { styles } from './poker-shuffled-biggest-tourney.styles'

export const PokerShuffledBiggestTourney = ({ animatedValue }: any) => {

  const store = useStores()
  const { careerStatsTourney } = store.PokerShuffledStore
  const { tourneyBiggestWon } = careerStatsTourney

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_texture}
      />

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_border_suites}
      />

      <CustomImageBackground
        style={styles.BackgroundTrophyImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_avatar}
      >
        <View style={styles.TrophyBackgroundContainer}>
          <View style={styles.TrophyBackground}/>
        </View>
        <AnimatedFastImage
          style={[styles.Trophy, {
            transform: [{
              scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.25, 1] })
            }]
          }]}
          resizeMode={'contain'}
          source={images.poker_shuffled_trophy}
        />
      </CustomImageBackground>

      <CustomText style={styles.HeaderText}>BIGGEST{'\n'}TOURNAMENT</CustomText>

      <View style={styles.Underline}>
        <View style={styles.UnderlineEnds}/>
        <View style={styles.UnderlineEnds}/>
      </View>

      <CustomText style={styles.NormalText}>Your biggest tournament winning is</CustomText>
      <CustomText style={styles.HighlightedTextAmount} numberOfLines={1}>{`₹${convertNumberToCommasKLC(tourneyBiggestWon.amount, false, true)}`}</CustomText>
      <CustomText style={styles.NormalText}>
        in <CustomText style={styles.HighlightedText} numberOfLines={1}>{tourneyBiggestWon.name}</CustomText>{'\n'}
        {tourneyBiggestWon.startDate ? 'on ' : ''}
        {tourneyBiggestWon.startDate ? <CustomText style={styles.HighlightedText}>{formatDate(tourneyBiggestWon.startDate, 'Do MMM\'YY')}</CustomText> : null}
      </CustomText>

    </View>
  )
}
