import React from 'react'
import { View } from 'react-native'

import { images } from '@utils'
import { colors } from '@theme'

import { AnimatedFastImage, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-you-hold-the-cards.styles'
import { Device } from '@baazi-games/rn-utils-device'

export const PokerShuffledYouHoldTheCards = ({ animatedValue }: any) => {

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_texture}
      />

       <AnimatedFastImage
        style={[styles.BackgroundImage, {
          transform: [{
            translateY: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, Device.screenHeight] })
          }]
        }]}
        resizeMode={'contain'}
        source={images.poker_shuffled_border_suites}
       />
      <AnimatedFastImage
        style={[styles.BackgroundImage, {
          transform: [{
            translateY: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [-Device.screenHeight, 0] })
          }]
        }]}
        resizeMode={'contain'}
        source={images.poker_shuffled_border_suites}
      />

      <CustomFastImage style={styles.Avatar} resizeMode={'contain'} source={images.poker_shuffled_shahid_you_hold_your_cards} />

      <CustomText style={styles.NormalText}>That's the thing about a game of Poker</CustomText>

      <PokerShuffledUnderline icon={'diamond'} color={colors.palette.red891}/>

      <CustomText style={styles.HeaderText}>'YOU HOLD{'\n'}THE CARDS'</CustomText>

    </View>
  )
}
