import React from 'react'
import { View } from 'react-native'

import { images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { CustomText } from '../../../custom-native-components'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'
import { AnimatedFastImage } from '../../../custom-fast-image'

import { styles } from './poker-shuffled-withdrawal-processed.styles'

export const PokerShuffledWithdrawalProcessed = ({ animatedValue }: any) => {

  const store = useStores()

  const { withdrawInterval } = store.PokerShuffledStore

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <AnimatedFastImage
        style={[styles.BackgroundImage, {
          transform: [{
            scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.1, 1] })
          }]
        }]}
        resizeMode={'cover'}
        source={images.poker_shuffled_background_big_diamond}
      />

      <View style={styles.CenterView}>
        <CustomText style={styles.HeaderText}>
          THE GAME WAS{'\n'}WORTH THE REWARDS
        </CustomText>

        <PokerShuffledUnderline color={colors.palette.red331} containerStyle={styles.Underline}/>

        <CustomText style={styles.NormalText}>
          One withdrawal processed every{'\n'}
          <CustomText style={styles.HighlightedText}>{withdrawInterval} seconds</CustomText> in 2022
        </CustomText>
      </View>
      <AnimatedFastImage
        style={[styles.BackgroundImageInvert, {
          transform: [{
            scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.1, 1] }),
          }, { scaleY: -1 }]
        }]}
        resizeMode={'cover'}
        source={images.poker_shuffled_background_big_diamond}
      />
    </View>
  )
}
