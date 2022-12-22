import React from 'react'
import { View } from 'react-native'

import { images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { LottieView } from '@components'

import { CustomImageBackground, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { EmojiPreset } from '../../../../screens/poker-tables/poker-modals/poker-modal-player-details'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-most-used-emoji.styles'

export const PokerShuffledMostUsedEmoji = () => {

  const store = useStores()

  const { mostUsedByAllEmojiId } = store.PokerShuffledStore

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_texture}
      />

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_border_suites}
        tintColor={colors.palette.red6AB}
      />

      <CustomImageBackground
        style={styles.BackgroundAvatarImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_avatar}
        tintColor={colors.palette.red6AB}
      >
        <View style={styles.EmojiBackgroundContainer}>
          <View style={styles.EmojiBackground}/>
        </View>
        <LottieView
          loop={true}
          autoPlay={true}
          source={(EmojiPreset.lotties[mostUsedByAllEmojiId] || EmojiPreset.lotties[1]).source}
          style={styles.Emoji}
        />
      </CustomImageBackground>

      <CustomText style={styles.HeaderText}>MOST USED EMOJI</CustomText>

      <PokerShuffledUnderline icon={'diamond'} color={colors.palette.red6AB}/>

      <CustomText style={styles.NormalText}>
        There's a lot of banter in the game.{'\n'}
        This one was the <CustomText style={styles.HighlightedText}>year's favourite.</CustomText>
      </CustomText>

    </View>
  )
}
