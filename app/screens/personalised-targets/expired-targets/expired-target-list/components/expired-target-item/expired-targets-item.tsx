import React from 'react'
import { Text, View } from 'react-native'
import { CustomImageBackground, CustomImage } from '@components'
import { images } from '@utils'
import { styles } from './expired-target-items.styles'
import { addCommasToNumber, fixedToDecimal } from '@baazi-games/js-common-utils'

type ExpiredTargetProps = {
  expireOn: string,
  totalCoinsEarned: number,
  totalPrizeClaimed: number
}

export const ExpiredTargetItem = (props: ExpiredTargetProps) => {
  const { expireOn = '', totalCoinsEarned = 0, totalPrizeClaimed = 0 } = props
  return (
        <View style={styles.Container}>
            <View style={styles.TopView}>
                <CustomImageBackground resizeMode={'contain'} source={images['expired_bg']} style={styles.ExpiredBackground}>
                    <View style={styles.ExpiredOverlay}>
                        <CustomImage resizeMode={'contain'} source={images['expired_tag']} style={styles.ExpiredTag} />
                    </View>
                    <View style={styles.ExpiryInfoContainer}>
                        <Text style={styles.PrizeText}>
                            PRIZE CLAIMED
                        </Text>
                        <CustomImage resizeMode={'contain'} source={images['thin_arrow_down']} style={styles.ArrowIcon} />
                    </View>
                    <View style={styles.InfoContainer}>
                        <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={styles.MoneyIcon} />
                        <Text style={styles.MoneyEarned}>
                            ₹{`${addCommasToNumber(fixedToDecimal(totalPrizeClaimed, 2, true))}`}
                        </Text>
                    </View>
                </CustomImageBackground>
            </View>
            <View style={styles.BottomContainer}>
                <CustomImageBackground source={images['expired_bg_overlay']} style={styles.ExpiredBackgroundOverlay} >
                    <View style={styles.BottomInfoContainer}>
                        <Text style={styles.CoinText}>
                            Coins Earned: <Text style={styles.InnerCoinText}>{`${addCommasToNumber(fixedToDecimal(totalCoinsEarned, 2, true))}`}</Text>
                        </Text>
                        <Text style={styles.ExpiryDateText}>
                            Expired: <Text style={styles.InnerDateText}>{`${expireOn}`}</Text>
                        </Text>
                    </View>
                </CustomImageBackground>
            </View>
        </View>
  )
}
