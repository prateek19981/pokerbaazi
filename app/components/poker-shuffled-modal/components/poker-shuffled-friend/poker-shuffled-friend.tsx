import React from 'react'
import { View } from 'react-native'

import { getAvatarIcon, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { AnimatedFastImage, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-friend.styles'

export const PokerShuffledFriend = ({ animatedValue }: any) => {

  const store = useStores()

  const { bestFriend } = store.PokerShuffledStore

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_clubs}
      />

      <View style={styles.BackgroundAvatarRaysContainer}>
        <AnimatedFastImage
          style={[styles.BackgroundAvatarRays, {
            transform: [{
              scale: animatedValue.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.1, 1] })
            }]
          }]}
          resizeMode={'contain'}
          source={images.poker_shuffled_background_club_rays}
          tintColor={colors.palette.yellowEAF}
        />
        <CustomFastImage
          style={styles.Avatar}
          resizeMode={'contain'}
          source={images[getAvatarIcon(bestFriend.avatarId)]}
        />
      </View>
      <CustomText style={styles.HeaderText}>BEST FRIEND</CustomText>

      <PokerShuffledUnderline icon={'club'} color={colors.palette.yellowEAF} containerStyle={styles.Underline}/>

      <CustomText style={styles.NormalText}>
        On the other hand, your buddy{'\n'}
      </CustomText>
      <CustomText style={styles.HighlightedTextUsername} numberOfLines={1}>{bestFriend.username}</CustomText>
      <CustomText style={styles.NormalText}>
        {'\n'}
        And you loved the face off and played a {'\n'}
        staggering <CustomText style={styles.HighlightedText}>{bestFriend.handsCount}</CustomText> hands together
      </CustomText>

    </View>
  )
}
