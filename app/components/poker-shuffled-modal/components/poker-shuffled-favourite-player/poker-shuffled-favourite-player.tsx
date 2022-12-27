import React from 'react'
import { View } from 'react-native'

import { getAvatarIcon, images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { AnimatedFastImage, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'

import { styles } from './poker-shuffled-favourite-player.styles'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

export const PokerShuffledFavouritePlayer = ({ animatedValue }) => {

  const store = useStores()

  const { favouriteOpponent } = store.PokerShuffledStore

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
        tintColor={colors.palette.red6AB}
      />

      <View style={styles.BackgroundContainer}>
        <AnimatedFastImage
          style={[styles.BackgroundAvatarRays, { transform: [{ rotate: animatedValue.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '30deg'] }) }] }]}
          resizeMode={'contain'}
          source={images.poker_shuffled_background_rays}
          tintColor={colors.palette.red6AB}
        />

        <AnimatedFastImage
          style={[styles.BackgroundAvatarChip, { transform: [{ rotate: animatedValue.interpolate({ inputRange: [0, 1], outputRange: ['45deg', '0deg'] }) }] }]}
          resizeMode={'contain'}
          source={images.poker_shuffled_background_chip}
        />

        <CustomFastImage
          style={styles.Avatar}
          resizeMode={'contain'}
          source={images[getAvatarIcon(favouriteOpponent.avatarId)]}
        />
      </View>

      <CustomText style={styles.HeaderText}>FAVOURITE{'\n'}OPPONENT</CustomText>

      <PokerShuffledUnderline icon={'diamond'} color={colors.palette.red6AB} containerStyle={styles.Underline}/>

      <CustomText style={styles.NormalText}>
        Also, thanks to you winning the{'\n'}<CustomText style={styles.HighlightedText}>most hands</CustomText> against
      </CustomText>
      <CustomText style={styles.HighlightedTextUsername} numberOfLines={1}>{favouriteOpponent.username}</CustomText>
      <CustomText style={styles.NormalText}>lost a bankable sum</CustomText>
    </View>
  )
}
