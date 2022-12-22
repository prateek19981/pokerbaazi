import React from 'react'
import { View } from 'react-native'

import { images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { AnimatedFastImage, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'

import { styles } from './poker-shuffled-top-performer.styles'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

export const PokerShuffledTopPerformer = ({ animatedValue }: any) => {

  const store = useStores()

  const { overallTourneyStats } = store.PokerShuffledStore
  const topPerformer = overallTourneyStats.topPerformer

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_clubs}
      />

      <View style={styles.BackgroundAvatarRaysContainer}>

        <CustomFastImage
          style={styles.BackgroundAvatarRays}
          resizeMode={'contain'}
          source={images.poker_shuffled_background_rays}
          tintColor={colors.palette.yellowEAF}
        >
        </CustomFastImage>

        <AnimatedFastImage
          style={[styles.BackgroundAvatarChip, {
            transform: [{ rotate: animatedValue.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '60deg'] }) }]
          }]}
          resizeMode={'contain'}
          source={images.poker_shuffled_background_chip}
        />
          <View style={styles.AvatarContainer}>
            <CustomFastImage
              style={styles.Avatar}
              resizeMode={'cover'}
              source={{ uri: topPerformer.imageUrl }}
            />
          </View>
      </View>

      <CustomText style={styles.HeaderText}>{topPerformer.tourneyName}</CustomText>

      <PokerShuffledUnderline icon={'club'} color={colors.palette.yellowEAF}/>

      <CustomText style={styles.NormalText}>{topPerformer.username || '-'}</CustomText>
      <CustomText style={styles.HighlightedText}>(won ₹{topPerformer.prizeWon})</CustomText>

    </View>
  )
}
