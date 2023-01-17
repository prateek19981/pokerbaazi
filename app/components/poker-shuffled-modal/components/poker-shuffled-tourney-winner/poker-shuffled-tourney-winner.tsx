import React from 'react'
import { View } from 'react-native'

import { images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { CustomText } from '../../../custom-native-components'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-tourney-winner.styles'
import { AnimatedFastImage } from '@components'

export const PokerShuffledTourneyWinner = ({ animatedValue }: any) => {

  const store = useStores()

  const { overallTourneyStats } = store.PokerShuffledStore

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <AnimatedFastImage
        style={[styles.BackgroundImage, {
          transform: [{
            scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.05, 1] })
          }]
        }]}
        resizeMode={'cover'}
        source={images.poker_shuffled_background_big_club}
      />
      <View style={styles.CenterView}>

        <CustomText style={styles.HeaderText}>YOU TOO COULD{'\n'}BE A LAKHPATI</CustomText>

        <PokerShuffledUnderline icon={'club'} color={colors.palette.white} containerStyle={styles.Underline}/>

        <CustomText style={styles.NormalText}>
          {overallTourneyStats.usersWonMinAmount} players <CustomText style={styles.HighlightedText}>Won ₹ {overallTourneyStats.minAmount}</CustomText>{'\n'}
          or more in Tournament Prizes
        </CustomText>
      </View>
      <AnimatedFastImage
        style={[styles.BackgroundImageInvert, {
          transform: [{
            scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.05, 1] }),
          }, { scaleY: -1 }]
        }]}
        resizeMode={'cover'} source={images.poker_shuffled_background_big_club} />
    </View>
  )
}
