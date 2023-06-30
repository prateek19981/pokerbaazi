import React from 'react'
import {
  CustomView,
  CustomText,
  CustomLottieView,
  CustomImageBackground,
  GradientText,
  CustomImage
} from '@components'
import { makeStyles } from './ftd-prize-item.styles'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, images } from '@utils'
import CoinLottie from '../../../../components/missions/assets/coin-rupee.json'
import { DefaultTextGradientColors } from '@constants'

export const FtdPrizeItem = ({ bonusAmount, maxBonusAmount, maxBonus }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors)
  return (
    <CustomView style={styles.PrizeItemBackground}>
      <CustomImageBackground resizeMode={'cover'} source={isDark ? images['image_missions_promo_bg_dark'] : images['image_missions_promo_bg']} style={styles.PrizeContainer}>
        <CustomView style={styles.CoinLottie}>
          <CustomLottieView source={CoinLottie} autoPlay={true} loop={true} />
        </CustomView>
        <CustomView>
          <GradientText useAngle={true} angle={180} gradientColors={DefaultTextGradientColors} style={styles.TotalReward}>{`\u20B9${convertNumberToCommasKLC(maxBonus ? maxBonusAmount : bonusAmount || 0)} `}</GradientText>
          <CustomText style={styles.PrizeType}>{translate(`missions.addonPrize`)}</CustomText>
        </CustomView>
        <CustomView style={styles.PromoContainer}>
          {
            maxBonus ? <CustomImage resizeMode={'contain'} style={styles.MaxPromoImage} source={images['image_missions_max_promo']} /> : <></>
          }
        </CustomView>
      </CustomImageBackground>
    </CustomView>
  )
}
