import React from 'react'
import { View } from 'react-native'

import { images } from '@utils'
import { colors } from '@theme'

import { AnimatedFastImage, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-intro.styles'

export const PokerShuffledIntro = ({ animatedValue }: any) => {

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <AnimatedFastImage
        style={[styles.BackgroundImage, {
          transform: [{
            scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.15, 1] })
          }]
        }]}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_texture}
      />

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_border_suites}
      />

      <CustomText style={styles.NormalText}>
        You <CustomText style={styles.HighlightedText}>won</CustomText> some,{'\n'}
        and you <CustomText style={styles.HighlightedText}>lost</CustomText> some
      </CustomText>

      <PokerShuffledUnderline icon={'diamond'} color={colors.palette.red891}/>

    </View>
  )
}
