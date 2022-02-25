import React from 'react'
import { View, Text, ImageBackground } from 'react-native'
import { convertNumberToCommasKLC, images } from '@utils'
import { styles } from './bonus-claimed-header-styles'
import { CustomImage } from '@components'

type Props = {
  claimedBonus: number
}

export const BonusClaimedHeader = (props: Props) => {
  const { claimedBonus = 0 } = props
  return (
    <View style={styles.Container}>
      <ImageBackground source={images['claimed-bg-confetti']} style={styles.BgImage} >
        <CustomImage resizeMode={'contain'} source={images['bonus-claimed-icon']} style={styles.ClaimedImage} />
        <Text style={styles.ClaimedBonusText}>
          {convertNumberToCommasKLC(claimedBonus)}
        </Text>
        <CustomImage resizeMode={'contain'} source={images['bonus-claimed-text']} style={styles.ClaimedTextImage} />
      </ImageBackground>
    </View>
  )
}
