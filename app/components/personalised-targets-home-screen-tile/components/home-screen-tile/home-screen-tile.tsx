import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { useTheme } from '@theme'
import { makeStyles } from './home-screen-tile.styles'
import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { FlatList, images, addCommasToNumber, fixedToDecimal, getCountDownTime, convertNumberToCommasKLC } from '@utils'
import { ProgressBar } from '../../../../screens/personalised-targets/components/progress-bar'

import { translate } from '@translate'
import { PRIZE_TYPES } from '@constants'
import { HomeScreenTileDataType } from '../../../../screens/personalised-targets/target-summary/model'

type HomeScreenTileProps = {
  targetData: HomeScreenTileDataType | any
}

export const HomeScreenTile: React.FunctionComponent<HomeScreenTileProps> = (props) => {
  const { colors, isDark } = useTheme()
  const navigation = useNavigation()
  const styles = makeStyles(colors, isDark)
  const { targetData = {} } = props
  const {
    totalCoinsConsumed = 0,
    totalCoinsEarned = 0,
    milestones = [],
    expireOn = '',
    activeMilestone = {},
    totalEligibleCoins = 0,
    targetId = 0
  } = targetData
  
  const eligibleCoinsToDisplay = totalEligibleCoins >= 0 ? totalEligibleCoins : 0

  const [percentageCompleted, setPercentageCompleted] = useState(0)
  const [coinsToEarn, setCoinsToEarn] = useState(0)
  const [prizeList, setPrizeList] = useState([])
  const [expiresOn, setExpiresOn] = useState('')

  const navigateToRoute = () => {
    navigation.navigate('TargetDetails', { targetId })
  }
  const getHomeTileData = () => {
    let tempMilestoneProgress = 0; let tempCoinsLeftToEarn = 0; let tempPrizes = []; let tempExpiry = ''
    const expireTime = getCountDownTime(expireOn)
    tempExpiry = expireTime.includes('s') ? '1m' : expireTime
    const getNextMilestoneData = totalEligibleCoins >= 0 && Object.keys(activeMilestone).length ? activeMilestone : milestones[milestones.length - 1]
    if (getNextMilestoneData?.coins >= 0) {
      const { coins = 0, prizes = {} } = getNextMilestoneData
      const percentage = coins ? (100 * totalEligibleCoins) / coins : 0
      tempMilestoneProgress = percentage >= 100 ? 100 : percentage
      tempCoinsLeftToEarn = coins - totalEligibleCoins
      tempPrizes = prizes
    }
    const tempPercentageCompleted = tempMilestoneProgress < 100 ? tempMilestoneProgress : 100
    const progressPercentage = tempPercentageCompleted >= 0 ? tempPercentageCompleted : 0
    setPercentageCompleted(fixedToDecimal(progressPercentage, 2, true))
    setCoinsToEarn(tempCoinsLeftToEarn)
    setPrizeList(tempPrizes)
    setExpiresOn(tempExpiry)
  }

  useEffect(() => {
    if (totalCoinsConsumed >= 0 && totalCoinsEarned >= 0) {
      getHomeTileData()
    }
  }, [targetData])


  const renderItem = ({ item }) => {
    switch (item.type) {
      case PRIZE_TYPES.TOURNAMENT:
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_prize_ticket_icon']} style={styles.TargetIconContainer} resizeMode={'cover'}
            />
            <CustomText numberOfLines={1} style={[styles.TargetText, styles.UppercaseStyle]}>{`ticket: `}
              <CustomText style={styles.TargetText}>{`${item.tournament_name}`}</CustomText>
            </CustomText>
          </View>
        )
      case PRIZE_TYPES.RCC:
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.TargetIconContainer} resizeMode={'cover'} />
            <CustomText numberOfLines={1} style={[styles.TargetText, styles.UppercaseStyle]}>{`${convertNumberToCommasKLC(fixedToDecimal(item.value, 2, true))} `}
              <CustomText style={styles.TargetText} >{translate("personalisedTarget.prizeTypes.rcc")}</CustomText>
            </CustomText>
          </View>
        )
      case PRIZE_TYPES.COMMISSION:
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.TargetIconContainer} resizeMode={'contain'} />
            <CustomText numberOfLines={1} style={[styles.TargetText, styles.UppercaseStyle]}>{`${convertNumberToCommasKLC(fixedToDecimal(item.value, 2, true))} `}
              <CustomText style={styles.TargetText} >{translate("personalisedTarget.prizeTypes.commission")}</CustomText>
            </CustomText>
          </View>
        )
      case PRIZE_TYPES.RCB:
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.TargetIconContainer} resizeMode={'cover'} />
            <CustomText numberOfLines={1} style={[styles.TargetText, styles.UppercaseStyle]}>{`${convertNumberToCommasKLC(fixedToDecimal(item.value, 2, true))} `}
              <CustomText style={styles.TargetText} >{translate("personalisedTarget.prizeTypes.rcb")}</CustomText>
            </CustomText>
          </View>
        )
      default:
        return <View />
    }
  }
  return (
    <CustomTouchableOpacity onPress={navigateToRoute}>
      <CustomImageBackground source={images['image_home_screen_tile']} resizeMode={'stretch'} style={styles.HomeScreenTileContainer}>
        <View style={styles.ActiveIconContainer}>
          <CustomImage source={images['active_target_tag']} resizeMode={'cover'} style={styles.ActiveIcon} />
        </View>
        <View style={styles.Header}>
          <View style={styles.ExpiryContainer}>
            <CustomText style={styles.ExpiryText}> {`Expiring in `}
              <CustomText style={styles.HighlightedText}>{expiresOn}</CustomText>
            </CustomText>
          </View>
          <View style={styles.CoinsContainer}>
            <CustomImage source={images['image_coins_stack']} resizeMode={'contain'} style={styles.CoinIcon} />
            <CustomText style={styles.CoinText}>{`Eligible Coins: ${addCommasToNumber(fixedToDecimal(eligibleCoinsToDisplay, 2, true))}`}</CustomText>
          </View>
        </View>
        <View style={styles.MiddleView}>
          <CustomImage source={images['image_target_icon']} resizeMode={'cover'} style={styles.TargetImage} />
          <View style={styles.TargetsContainer}>
            <View style={styles.TargetHeaderContainer}>
              <CustomText style={styles.TargetHeaderText}>EARN COINS & WIN</CustomText>
              <CustomImage source={images['image_right_arrow_icon']} resizeMode={'contain'} style={styles.ArrowIcon} />
            </View>
            <FlatList showsVerticalScrollIndicator={false} data={prizeList} renderItem={renderItem} keyExtractor={(item, index) => `PickerItem-${index}`} />
          </View>
        </View>
        <View style={styles.ProgressContainer}>
          <ProgressBar progressPercentage={percentageCompleted || 0} progressBackgroundColor={colors.palette.blue385} />
          {
            percentageCompleted < 100 ? (
              <View style={styles.ProgressContentContainer}>
                <CustomText style={styles.EarnText}>
                  {`${fixedToDecimal(percentageCompleted, 2, true)}% completed. Earn`}
                </CustomText>
                <CustomImage resizeMode={'contain'} source={images['money_coin']} style={styles.InProgressMoneyCoin} />
                <CustomText style={styles.InProgressMoreCoinText}>
                  {`${addCommasToNumber(fixedToDecimal(coinsToEarn, 2, true))} more coins `}
                </CustomText>
                <CustomText style={styles.EarnText}>
                  to win prize.
                </CustomText>
              </View>
            ) : (
              <View style={styles.ProgressContentContainer}>
                <CustomText style={styles.EarnText}>
                  {`${fixedToDecimal(percentageCompleted, 0, true)}% completed.`}
                </CustomText>
              </View>
            )
          }
        </View>
      </CustomImageBackground>
    </CustomTouchableOpacity>
  )
}
