import React, { useRef, useState, useEffect } from 'react'
import { View, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { useTheme } from '@theme'
import { makeStyles } from './home-screen-tile.styles'
import { CustomImage, CustomImageBackground, CustomTouchableOpacity } from '@components'
import { FlatList, images } from '@utils'
import { ProgressBar } from '../../../../screens/personalised-targets/components/progress-bar'
import { getTimeLeft } from '@baazi-games/js-common-utils/src/date'
import { addCommasToNumber, convertNumberToCommasKLC, fixedToDecimal } from '@baazi-games/js-common-utils'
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

  const [percentageCompleted, setPercentageCompleted] = useState(0)
  const [coinsToEarn, setCoinsToEarn] = useState(0)
  const [prizeList, setPrizeList] = useState([])

  const navigateToRoute = () => {
    navigation.navigate('TargetDetails', {targetId} )
  }

  const getHomeTileData = () => {
    let tempMilestoneProgress = 0; let tempCoinsLeftToEarn = 0; let tempPrizes = []
    const getNextMilestoneData: any = totalEligibleCoins ? milestones.find(item => item.coins > totalEligibleCoins) || milestones[milestones.length - 1] : milestones?.[0] || null
    if (getNextMilestoneData?.coins >= 0) {
      const { coins = 0, prizes = {} } = getNextMilestoneData
      tempMilestoneProgress =coins ? (100 * totalEligibleCoins)/coins : 0
      tempCoinsLeftToEarn = coins - totalEligibleCoins
      tempPrizes = prizes['type'] ? [prizes] : Object.entries(prizes).map(([key, value]) => ({ type: key, value }))
    }
    setPercentageCompleted(Math.round(tempMilestoneProgress < 100 ? tempMilestoneProgress : 100))
    setCoinsToEarn(tempCoinsLeftToEarn)
    setPrizeList(tempPrizes)
  }

  useEffect(() => {
    if (totalCoinsConsumed >= 0 && totalCoinsEarned >= 0) {
      getHomeTileData()
    }
  }, [targetData])

  const getHomeTileData = () => {
    let tempMilestoneProgress = 0; let tempCoinsLeftToEarn = 0; let tempPrizes = []
    const getNextMilestoneData = totalEligibleCoins >= 0 ? activeMilestone || milestones[milestones.length - 1] : null
    if (getNextMilestoneData?.coins >= 0) {
      const { coins = 0, prizes = {} } = getNextMilestoneData
      const percentage = coins ? (100 * totalEligibleCoins) / coins : 0
      tempMilestoneProgress = percentage >= 100 ? 100 : percentage
      tempCoinsLeftToEarn = coins - totalEligibleCoins
      tempPrizes = prizes['type'] ? [prizes] : Object.entries(prizes).map(([key, value]) => ({ type: key, value }))
    }
    setPercentageCompleted(Math.round(tempMilestoneProgress < 100 ? tempMilestoneProgress : 100))
    setCoinsToEarn(tempCoinsLeftToEarn)
    setPrizeList(tempPrizes)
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
            <Text numberOfLines={1} style={[styles.TargetText, styles.UppercaseStyle]}>{`ticket: `}
              <Text style={styles.TargetText}>{`${item.value}`}</Text>
            </Text>
          </View>
        )
      case PRIZE_TYPES.RCC:
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.TargetIconContainer} resizeMode={'cover'} />
            <Text numberOfLines={1} style={[styles.TargetText, styles.UppercaseStyle]}>{`${convertNumberToCommasKLC(item.value)} `}
              <Text style={styles.TargetText} >{translate("personalisedTarget.rcc")}</Text>
            </Text>
          </View>
        )
      case PRIZE_TYPES.COMMISSION:
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.TargetIconContainer} resizeMode={'contain'} />
            <Text numberOfLines={1} style={[styles.TargetText, styles.UppercaseStyle]}>{`${convertNumberToCommasKLC(item.value)} `}
              <Text style={styles.TargetText} >{translate("personalisedTarget.comission")}</Text>
            </Text>
          </View>
        )
      case PRIZE_TYPES.RCB:
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.TargetIconContainer} resizeMode={'cover'} />
            <Text numberOfLines={1} style={[styles.TargetText, styles.UppercaseStyle]}>{`${convertNumberToCommasKLC(item.value)} `}
              <Text style={styles.TargetText} >{translate("personalisedTarget.rcb")}</Text>
            </Text>
          </View>
        )
      default:
        return <>
        </>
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
            <Text style={styles.ExpiryText}> {`Expiring in `}
              <Text style={styles.HighlightedText}>{getTimeLeft(expireOn)}</Text>
            </Text>
          </View>
          <View style={styles.CoinsContainer}>
            <CustomImage source={images['image_coins_stack']} resizeMode={'contain'} style={styles.CoinIcon} />
            <Text style={styles.CoinText}>{`Eligible Coins: ${addCommasToNumber(fixedToDecimal(totalEligibleCoins, 2, true))}`}</Text>
          </View>
        </View>
        <View style={styles.MiddleView}>
          <CustomImage source={images['image_target_icon']} resizeMode={'cover'} style={styles.TargetImage} />
          <View style={styles.TargetsContainer}>
            <View style={styles.TargetHeaderContainer}>
              <Text style={styles.TargetHeaderText}>EARN COINS & WIN</Text>
              <CustomImage source={images['image_right_arrow_icon']} resizeMode={'contain'} style={styles.ArrowIcon} />
            </View>
            <FlatList showsVerticalScrollIndicator={false} data={prizeList} renderItem={renderItem} keyExtractor={(item, index) => `PickerItem-${index}`} />
          </View>
        </View>
        <View style={styles.ProgressContainer}>
          <ProgressBar progressPercentage={percentageCompleted || 0} />
          {
            percentageCompleted !== 100 ? (
              <View style={styles.ProgressContentContainer}>
                <Text style={styles.EarnText}>
                  {`${percentageCompleted}% completed. Earn`}
                </Text>
                <CustomImage resizeMode={'contain'} source={images['money_coin']} style={styles.InProgressMoneyCoin} />
                <Text style={styles.InProgressMoreCoinText}>
                  {`${addCommasToNumber(fixedToDecimal(coinsToEarn, 2, true))} more coins `}
                </Text>
                <Text style={styles.EarnText}>
                  to win prize.
                </Text>
              </View>
            ) : (
              <View style={styles.ProgressContentContainer}>
                <Text style={styles.EarnText}>
                  {`${percentageCompleted}% completed.`}
                </Text>
              </View>
            )
          }
        </View>
      </CustomImageBackground>
    </CustomTouchableOpacity>
  )
}
