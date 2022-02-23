import React from 'react'
import { View, Text, ImageBackground } from 'react-native'
import { observer } from 'mobx-react-lite'

import { images } from '@utils'
import { useStores } from '@models'
import { Button } from '../rn-elements'
import { CustomImage } from '../custom-image'

import { styles } from './how-to-card.styles'

export const HowToCard = observer(() => {
  const store = useStores()
  const { showHowToUnlockFtd, hideHowToUnlockFtdBonus } = store.UserStore

  const hideSection = () => {
    hideHowToUnlockFtdBonus()
  }

  return (
    showHowToUnlockFtd ? <View style={styles.Container} >
      <ImageBackground
        source={images['image-confetti']}
        style={styles.BackgroundImage}
        resizeMode={'contain'}
        imageStyle={styles.ImageBackground}
      >
        <View style={styles.TitleContainer}>
          <View style={styles.TitleIconContainer}>
            <CustomImage source={images['image-ftd-release']} style={styles.TitleIcon}/>
          </View>
          <View style={styles.TextContainer}>
            <Text style={styles.Title}>How To Release Bonus?</Text>
          </View>
        </View>
        <View style={styles.Content}>
          <View style={styles.LeftRow}>
            <CustomImage source={images['image-ftd-poker-table']} style={styles.Icon}/>
            <View style={styles.Divider} />
            <CustomImage source={images['image-ftd-coins-cash']} style={styles.Icon}/>
            <View style={styles.Divider} />
            <CustomImage source={images['image-ftd-casino']} style={styles.Icon}/>
          </View>
          <View style={styles.RightRow}>
            <View style={styles.TileContainer}>
              <Text style={styles.TitleText}>Play on cash table</Text>
              <Text style={styles.SubTitleText}>Click on Cash Games on the home lobby, select your favorite game and start playing.</Text>
            </View>
            <View style={styles.TileContainer}>
              <Text style={styles.TitleText}>Make coins</Text>
              <Text style={styles.SubTitleText}>Playing hands on cash game tables helps a player in generating coins.</Text>
            </View>
            <View style={styles.TileContainer}>
              <Text style={styles.TitleText}>Get bonus on every hand</Text>
              <Text style={styles.SubTitleText}>Amount equivalent to 50% of coins generated will be unlocked after a hand is over.</Text>
            </View>
          </View>
        </View>
        <Button title='Okay, Got It' titleStyle={styles.Button} type='clear' onPress={hideSection}/>
      </ImageBackground>
    </View>
      : null
  )
})
