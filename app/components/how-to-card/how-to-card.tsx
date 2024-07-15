import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { images } from '@utils'
import { useStores } from '@models'

import { Button } from '../rn-elements'
import { CustomImage, CustomImageBackground, CustomText } from '../custom-native-components'

import { styles } from './how-to-card.styles'

export const HowToCard = observer(() => {

  const store = useStores()

  if (!store.AppStateStore.showHowToUnlockFtd) return null

  return (
    <View style={styles.Container} >
      <CustomImageBackground
        source={images['image_confetti']}
        style={styles.BackgroundImage}
        contentFit={'contain'}
        imageStyle={styles.ImageBackground}
      >
        <View style={styles.TitleContainer}>
          <View style={styles.TitleIconContainer}>
            <CustomImage source={images['image_ftd_release']} style={styles.TitleIcon}/>
          </View>
          <View style={styles.TextContainer}>
            <CustomText style={styles.Title}>How To Release Bonus?</CustomText>
          </View>
        </View>
        <View style={styles.Content}>
          <View style={styles.LeftRow}>
            <CustomImage source={images['image_ftd_poker_table']} style={styles.Icon}/>
            <View style={styles.Divider} />
            <CustomImage source={images['image_ftd_coins_cash']} style={styles.Icon}/>
            <View style={styles.Divider} />
            <CustomImage source={images['image_ftd_casino']} style={styles.Icon}/>
          </View>
          <View style={styles.RightRow}>
            <View style={styles.TileContainer}>
              <CustomText style={styles.TitleText}>Play on cash table</CustomText>
              <CustomText style={styles.SubTitleText}>Click on Cash Games on the home lobby, select your favorite game and start playing.</CustomText>
            </View>
            <View style={styles.TileContainer}>
              <CustomText style={styles.TitleText}>Make coins</CustomText>
              <CustomText style={styles.SubTitleText}>Playing hands on cash game tables helps a player in generating coins.</CustomText>
            </View>
            <View style={styles.TileContainer}>
              <CustomText style={styles.TitleText}>Get bonus on every hand</CustomText>
              <CustomText style={styles.SubTitleText}>Amount equivalent to 50% of coins generated will be released after a hand is over.</CustomText>
            </View>
          </View>
        </View>
        <Button title='Okay, Got It' titleStyle={styles.Button} type='clear' onPress={store.AppStateStore.hideHowToUnlockFtdBonus}/>
      </CustomImageBackground>
    </View>
  )
})
