import React from 'react'
import { View } from 'react-native'

import { images } from '@utils'
import { colors } from '@theme'

import { CustomText } from '../../../custom-native-components'
import { AnimatedFastImage } from '../../../custom-fast-image'

import { styles } from './poker-shuffled-hands-intro.styles'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

export const PokerShuffledHandsIntro = ({ animatedValue }: any) => {

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <AnimatedFastImage
        style={[styles.BackgroundImage, {
          transform: [{
            scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.15, 1] })
          }]
        }]}
        resizeMode={'cover'}
        source={images.poker_shuffled_background_hearts}
      />

      <CustomText style={styles.NormalText}>
        All of those hands added up{'\n'}
        To your <CustomText style={styles.HighlightedText}>best one</CustomText> so far
      </CustomText>

      <PokerShuffledUnderline icon={'heart'} color={colors.palette.red331}/>

    </View>
  )
}
