import React from 'react'
import { View } from 'react-native'

import { images, convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { CustomText } from '../../../custom-native-components'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'
import { AnimatedFastImage } from '../../../custom-fast-image'

import { styles } from './poker-shuffled-prize-distributed.styles'

export const PokerShuffledPrizeDistributed = ({ animatedValue }: any) => {

  const store = useStores()

  const { overallTourneyStats } = store.PokerShuffledStore

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <AnimatedFastImage
        style={[styles.BackgroundImage, {
          transform: [{
            scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.1, 1] })
          }]
        }]}
        resizeMode={'cover'}
        source={images.poker_shuffled_background_big_heart_top}
      />
      <View style={styles.CenterView}>

        <CustomText style={styles.HeaderText}>TOTAL PRIZE MONEY{'\n'}DISTRIBUTED</CustomText>

        <PokerShuffledUnderline icon={'heart'} color={colors.palette.blue36B} containerStyle={styles.Underline}/>

        <CustomText style={styles.HighlightedText}>₹{convertNumberToCommasKLC(overallTourneyStats.totalDistributedAmount || 0)}</CustomText>
        <CustomText style={styles.NormalText}>
          was up for grabs in{'\n'}tournament prizes this year
        </CustomText>

      </View>
      <AnimatedFastImage
        style={[styles.BackgroundImage, {
          transform: [{
            scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.1, 1] })
          }]
        }]}
        resizeMode={'cover'}
        source={images.poker_shuffled_background_big_heart_bottom}
      />
    </View>
  )
}
