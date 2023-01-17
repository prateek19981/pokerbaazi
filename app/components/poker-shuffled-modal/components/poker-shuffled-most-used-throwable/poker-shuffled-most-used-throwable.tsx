import React from 'react'
import { View } from 'react-native'

import { CustomLottieView } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { CustomImageBackground, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'
import { getLottieSource } from '../../../../screens/poker-tables/poker-modals/poker-modal-player-details'

import { styles } from './poker-shuffled-most-used-throwable.styles'

export const PokerShuffledMostUsedThrowable = () => {

  const store = useStores()

  const { mostUsedByAllThrowableId } = store.PokerShuffledStore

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
        <CustomLottieView
          loop={true}
          autoPlay={true}
          source={getLottieSource(mostUsedByAllThrowableId, true)}
          style={styles.Emoji}
        />

      </CustomImageBackground>

      <CustomText style={styles.HeaderText}>MOST USED{'\n'}THROWABLE</CustomText>

      <PokerShuffledUnderline icon={'heart'} containerStyle={styles.Underline}/>

      <CustomText style={styles.NormalText}>
        You can get even more expressive{'\n'}with this year's
        <CustomText style={styles.HighlightedText}> top throwable</CustomText>
      </CustomText>

    </View>
  )
}
