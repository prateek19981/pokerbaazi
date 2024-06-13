import React from 'react'
import { View, ImageBackground } from 'react-native'

import { CustomImage, CustomText } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { getImage } from '@assets'

import { styles } from './bonus-claimed-header-styles'

type Props = {
  claimedBonus: number
}

export const BonusClaimedHeader = (props: Props) => {
  const { claimedBonus = 0 } = props
  return (
    <View style={styles.Container}>
      <ImageBackground source={getImage('claimed_bg_confetti')} style={styles.BgImage}>
        <CustomImage resizeMode={'contain'} source={getImage('bonus_claimed_icon')} style={styles.ClaimedImage} />
        <CustomText style={styles.ClaimedBonusText}>{convertNumberToCommasKLC(claimedBonus)}</CustomText>
        <CustomImage resizeMode={'contain'} source={getImage('bonus_claimed_text')} style={styles.ClaimedTextImage} />
      </ImageBackground>
    </View>
  )
}
