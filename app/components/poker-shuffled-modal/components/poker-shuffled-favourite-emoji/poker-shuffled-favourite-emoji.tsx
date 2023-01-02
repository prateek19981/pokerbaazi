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

import { styles } from './poker-shuffled-favourite-emoji.styles'

export const PokerShuffledFavouriteEmoji = () => {

  const store = useStores()
  let emojiIdCount = 0
  let emojiId = "0"

  Object.keys(store.PokerTables.emojiUsed).forEach((key) => {
    if (key.includes("emoji") && store.PokerTables.emojiUsed[key] > emojiIdCount) {
      emojiId = key
      emojiIdCount = store.PokerTables.emojiUsed[key]
    }
  })
  if (emojiIdCount) {
    emojiId = emojiId.replace("emojiId-", "")
  } else {
    const index = Number(store.AuthStore.userId) % EmojiPreset.lotties.length
    emojiId = EmojiPreset.lotties[index].id
  }

  const { favouriteEmojiId } = store.PokerShuffledStore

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
      >
        <LottieView
          loop={true}
          autoPlay={true}
          source={(EmojiPreset.lotties[favouriteEmojiId] || EmojiPreset.lotties[Number(emojiId)] || EmojiPreset.lotties[0]).source}
          style={styles.Emoji}
        />

      </CustomImageBackground>

      <CustomText style={styles.HeaderText}>FAVOURITE EMOJI</CustomText>

      <PokerShuffledUnderline icon={'club'}/>

      <CustomText style={styles.NormalText}>
        The emoji you used to
        <CustomText style={styles.HighlightedText}> express the most</CustomText>
      </CustomText>

    </View>
  )
}
