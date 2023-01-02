import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { images } from '@utils'
import { colors } from '@theme'

import { CustomImageBackground, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'

import { styles } from './poker-shuffled-favourite-theme.styles'

export const PokerShuffledFavouriteTheme = observer(() => {

  return (
    <View style={styles.Container}>

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_suites}
        tintColor={colors.palette.red8D3}
      />

      <CustomImageBackground
        style={styles.ThemeContainer}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_heart}
      >

        <View style={styles.ThemeBackgroundContainer}>
          <View style={styles.ThemeBackground}/>
        </View>
        <CustomFastImage
          resizeMode={'contain'}
          source={images.image_desk_1}
          style={styles.Theme}
        />

      </CustomImageBackground>

      <CustomText style={styles.HeaderText}>FAVOURITE THEME</CustomText>

      <View style={styles.Underline}>
        <View style={styles.UnderlineEnds}/>
        <View style={styles.UnderlineEnds}/>
      </View>

      <CustomText style={styles.NormalText}>
        And the<CustomText style={styles.HighlightedText}> table theme</CustomText>that almost {'\n'}
        became your wallpaper
      </CustomText>

    </View>
  )
})
