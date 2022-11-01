import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText } from '@components'
import { images, addCommasToNumber, fixedToDecimal, convertNumberToCommasKLC } from '@utils'
import { Icon, colors } from '@theme'
import { styles } from './personalised-targets-expired-target-items.styles'
import { translate } from '@translate'

type PersonalisedTargetExpiredTargetProps = {
  expireOn: string
  totalCoinsEarned: number
  totalPrizeClaimed: number
}

export const PersonalisedTargetExpiredTargetItem = (props: PersonalisedTargetExpiredTargetProps) => {
  const { expireOn = '', totalCoinsEarned = 0, totalPrizeClaimed = 0 } = props
  return (
    <View style={styles.Container}>
      <View style={styles.TopView}>
        <CustomImageBackground resizeMode={'contain'} source={images['expired_bg']} style={styles.ExpiredBackground}>
          <View style={styles.ExpiredOverlay}>
            <CustomImage resizeMode={'contain'} source={images['expired_tag']} style={styles.ExpiredTag} />
          </View>
          <View style={styles.ExpiryInfoContainer}>
            <CustomText style={styles.PrizeText}>{translate('personalisedTarget.capPrizeClaimed')}</CustomText>
            <Icon name={'more-arrow'} size={10} color={colors.palette.white} style={styles.ArrowIcon} />
          </View>
          <View style={styles.InfoContainer}>
            <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
            <CustomText style={styles.MoneyEarned}>₹{`${addCommasToNumber(fixedToDecimal(totalPrizeClaimed, 2, true))}`}</CustomText>
          </View>
        </CustomImageBackground>
      </View>
      <View style={styles.BottomContainer}>
        <CustomImageBackground source={images['expired_bg_overlay']} style={styles.ExpiredBackgroundOverlay}>
          <View style={styles.BottomInfoContainer}>
            <CustomText style={styles.CoinText}>
              Coins Earned:{' '}
              <CustomText style={styles.InnerCoinText}>{`${convertNumberToCommasKLC(totalCoinsEarned, true, false, false)}`}</CustomText>
            </CustomText>
            <CustomText style={styles.ExpiryDateText}>
              Expired: <CustomText style={styles.InnerDateText}>{`${expireOn}`}</CustomText>
            </CustomText>
          </View>
        </CustomImageBackground>
      </View>
    </View>
  )
}
