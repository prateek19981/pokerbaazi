import * as React from 'react'
import { ImageBackground, View } from 'react-native'

import { STAKES_COLOR_CONFIG } from '@constants'
import { images } from '@utils'
import WinnerGlow from '../../assets/leaderboard-winner-glow.svg'
import { CustomImage, CustomText, GradientText } from '@components'
import { styles } from './leaderboard-congratulations.style'

export const LeaderboardCongratulations = () => {
  return (
    <View style={styles.Container}>
      <ImageBackground source={images['image_blue_oval_shape']} style={styles.AvatarContainer}>
        <WinnerGlow />
      </ImageBackground>

      <View style={styles.PrizeContainer}>
        <CustomImage source={images['image_small_cup_icon']} height={20} width={20} />
        <CustomText style={styles.PrizeText}>{'PRIZE '}</CustomText>
        <GradientText style={styles.PrizeMoney}>{'\u20B9'} 3.5Cr</GradientText>
      </View>

      <View style={styles.CongratulationContainer}>
        <CustomImage source={images['image_congratulations']} height={18} width={193}/>
      </View>

      <View style={styles.WalletContainer}>
        <View>
          <View style={styles.durationInfo}>
            <CustomImage source={images['image_coin_stack_icon']} height={16} width={16} />
            <CustomText style={styles.durationText}>4.340</CustomText>
          </View>
          <CustomText>COINS</CustomText>
        </View>

        <View>
          <View style={styles.durationInfo}>
            <CustomImage source={images['image_cash']} height={16} width={16} />
            <CustomText style={styles.durationText}>{'\u20B9'} 75,000</CustomText>
          </View>
          <CustomText>MY WINNINGS</CustomText>
        </View>
      </View>

      <CustomText style={styles.durationText}>{'\u20B9'}</CustomText>
    </View>
  )
}
