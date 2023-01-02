import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-user-intro.styles'

export const PokerShuffledUserIntro = observer(() => {

  const store = useStores()

  const { userNickname } = store.AuthStore
  const { showGeneric } = store.PokerShuffledStore

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_suites}
        tintColor={colors.palette.blue1B2}
      />

      <CustomFastImage style={styles.TitleImage} resizeMode={'contain'} source={images.poker_shuffled_image} />

      <PokerShuffledUnderline icon={'club'}/>

      {
        showGeneric ? (
          <CustomText style={styles.HighlightedText}>
            {'2022 '}
            <CustomText style={styles.NormalText}>
              really flew by!{'\n'}And here's how we
            </CustomText>
            {' raised'} <CustomText style={styles.NormalText}>our game this year</CustomText>
          </CustomText>

        ) : (
          <CustomText style={styles.HighlightedText}>
            {'2022 '}
            <CustomText style={styles.NormalText}>
              really flew by,{'\n'} but we kept a close eye on
            </CustomText>
            {' you'}
          </CustomText>

        )
      }
      {
        showGeneric ? null : (
          <CustomText style={[styles.NormalText, styles.Spacing]}>
            Welcome to your {'\n'}Shuffled,

            <CustomText style={styles.HighlightedText}>
              {` ${userNickname}`}
            </CustomText>
          </CustomText>
        )
      }

    </View>
  )
})
