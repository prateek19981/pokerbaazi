import React, { useMemo } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, PersonalisedTargetsPrizeItem, PersonalisedTargetsProgressBar } from '@components'
import { addCommasToNumber, fixedToDecimal, getCountDownTime, images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useTheme } from '@theme'

import { HomeScreenTileDataType } from '../../../../screens/personalised-target-summary/model'

import { makeStyles } from './home-screen-tile.styles'
import { useStores } from '@models'

type HomeScreenTileProps = {
  targetData: HomeScreenTileDataType | any
}

export const HomeScreenTile: React.FunctionComponent<HomeScreenTileProps> = (props) => {
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { targetData } = props
  const { expireOn, activeMilestone, totalEligibleCoins, targetId, targetName } = targetData || {}

  const navigateToRoute = () => {
    trackEventCleverTap(TRACK_EVENTS.TARGET_HOME_TILE_CLICKED, store.AuthStore, {
      targetId: targetId || '',
      targetName: targetName || ''
    })
    navigation.navigate('PersonalisedTargetDetails', { targetId })
  }

  const [percentageCompleted, coinsToEarn, expiresOn] = useMemo(() => {

    const expireTime = getCountDownTime(expireOn)
    const targetExpiry = expireTime.includes('s') ? '1m' : expireTime
    const progressPercentage = totalEligibleCoins < activeMilestone.coins
      ? Math.max(Math.min(100 * (totalEligibleCoins / activeMilestone.coins), 99.99), 0)
      : 100
    const coinsLeftToEarn = activeMilestone.coins - totalEligibleCoins

    return [
      fixedToDecimal(progressPercentage, 2, true),
      Math.max(coinsLeftToEarn, 0),
      targetExpiry
    ]

  }, [targetData])

  return (
    <CustomTouchableOpacity onPress={navigateToRoute}>
      <CustomImageBackground source={images.image_home_screen_tile} resizeMode={'stretch'} style={styles.HomeScreenTileContainer}>
        <View style={styles.ActiveIconContainer}>
          <CustomImage source={images.active_target_tag} resizeMode={'cover'} style={styles.ActiveIcon} />
        </View>
        <View style={styles.Header}>
          <View style={styles.ExpiryContainer}>
            <CustomText style={styles.ExpiryText}>{` Expiring in `}
              <CustomText style={styles.HighlightedText}>{expiresOn}</CustomText>
            </CustomText>
          </View>
          <View style={styles.CoinsContainer}>
            <CustomImage source={images.image_coins_stack} resizeMode={'contain'} style={styles.CoinIcon} />
            <CustomText style={styles.CoinText}>
              {`Eligible Coins: ${addCommasToNumber(fixedToDecimal(Math.max(totalEligibleCoins, 0), 2, true))}`}
            </CustomText>
          </View>
        </View>
        <View style={styles.MiddleView}>
          <CustomImage source={images.image_target_icon} resizeMode={'cover'} style={styles.TargetImage} />
          <View style={styles.TargetsContainer}>
            <View style={styles.TargetHeaderContainer}>
              <CustomText style={styles.TargetHeaderText}>EARN COINS & WIN</CustomText>
              <CustomImage source={images.image_right_arrow_icon} resizeMode={'contain'} style={styles.ArrowIcon} />
            </View>
            {activeMilestone?.prizes?.map((prize, index) => (
              <PersonalisedTargetsPrizeItem
                key={`item-${index}`}
                prize={prize}
                showFullTitle={true}
                containerStyle={styles.TargetView}
                imageStyle={styles.TargetIconContainer}
                textStyle={styles.TargetText}
              />
            ))}
          </View>
        </View>
        <View style={styles.ProgressContainer}>
          <PersonalisedTargetsProgressBar progressPercentage={percentageCompleted || 0} progressBackgroundColor={colors.palette.blue385} />
          {percentageCompleted < 100 ? (
            <View style={styles.ProgressContentContainer}>
              <CustomText style={styles.EarnText}>{`${fixedToDecimal(percentageCompleted, 2, true)}% completed. Earn`}</CustomText>
              <CustomImage resizeMode={'contain'} source={images.money_coin} style={styles.InProgressMoneyCoin} />
              <CustomText style={styles.InProgressMoreCoinText}>
                {`${addCommasToNumber(fixedToDecimal(coinsToEarn, 2, true))} more coins `}
              </CustomText>
              <CustomText style={styles.EarnText}>to win prize.</CustomText>
            </View>
          ) : (
            <View style={styles.ProgressContentContainer}>
              <CustomText style={styles.EarnText}>
                {`${fixedToDecimal(percentageCompleted, 0, true)}% completed.`}
              </CustomText>
            </View>
          )}
        </View>
      </CustomImageBackground>
    </CustomTouchableOpacity>
  )
}
