import React from 'react'
import { View } from 'react-native'

import { LottieView } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { CustomImageBackground, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { EmojiPreset } from '../../../../screens/poker-tables/poker-modals/poker-modal-player-details'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-most-used-throwable.styles'

export const PokerShuffledMostUsedThrowable = () => {

  const store = useStores()

  const { mostUsedByAllThrowableId } = store.PokerShuffledStore

  const throwableObject = EmojiPreset.throwingObjects.find(throwable => String(throwable.id) === String(mostUsedByAllThrowableId))

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_suites}
        tintColor={colors.palette.blue1B2}
      />

      <CustomImageBackground
        style={styles.EmojiBackground}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_heart_rays_top}
        tintColor={colors.palette.red331}
      >
        <LottieView
          loop={true}
          autoPlay={true}
          source={(throwableObject || EmojiPreset.throwingObjects[0])?.source}
          style={styles.Emoji}
        />

      </CustomImageBackground>

      <CustomText style={styles.HeaderText}>MOST USED{'\n'}THROWABLE</CustomText>

      <PokerShuffledUnderline icon={'heart'} containerStyle={styles.Underline}/>

      <CustomText style={styles.NormalText}>
        You can get even more expressive{'\n'}With this year's
        <CustomText style={styles.HighlightedText}> top throwable</CustomText>
      </CustomText>

    </View>
  )
}
