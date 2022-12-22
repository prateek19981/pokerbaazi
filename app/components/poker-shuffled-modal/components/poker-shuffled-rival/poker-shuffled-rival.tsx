import React from 'react'
import { Animated, View } from 'react-native'

import { getAvatarIcon, images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { AnimatedFastImage, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-rival.styles'

export const PokerShuffledRival = ({ animatedValue }: any) => {

  const store = useStores()

  const { bestRival } = store.PokerShuffledStore

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <CustomFastImage
        style={styles.BackgroundImage as any}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_texture}
      />

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_border_suites}
      />

      <View style={styles.BackgroundImageContainer}>
        <AnimatedFastImage
          style={[styles.BackgroundAvatarImage, { transform: [{ rotate: animatedValue.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '36deg'] }) }] }]}
          resizeMode={'contain'}
          source={images.poker_shuffled_background_avatar}
        />

        <Animated.View style={styles.AvatarBackgroundContainer}>
          <View style={styles.AvatarBackground}/>
        </Animated.View>
        <CustomFastImage
          style={styles.Avatar}
          resizeMode={'contain'}
          source={images[getAvatarIcon(bestRival.avatarId)]}
        />

      </View>

      <CustomText style={styles.HeaderText}>RIVAL NO.1</CustomText>

      <PokerShuffledUnderline icon={'diamond'} color={colors.palette.red891} containerStyle={styles.Underline}/>

      <CustomText style={styles.NormalText}>
        Thanks to you losing the <CustomText style={styles.HighlightedText}>most hands</CustomText>,{'\n'}
      </CustomText>
      <CustomText style={styles.HighlightedTextUsername} numberOfLines={1}>{bestRival.username}</CustomText>
      <CustomText style={styles.NormalText}>earned a bankable sum</CustomText>

    </View>
  )
}
