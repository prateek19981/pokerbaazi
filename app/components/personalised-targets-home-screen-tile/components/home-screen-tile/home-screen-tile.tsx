import React, { useRef } from 'react'
import { View, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { useTheme } from '@theme'
import { makeStyles } from './home-screen-tile.styles'
import { CustomImage, CustomImageBackground, CustomTouchableOpacity } from '@components'
import { FlatList, images } from '@utils'
import { ProgressBar } from '../../../../screens/personalised-targets/components/progress-bar'
import { getTimeLeft } from '@baazi-games/js-common-utils/src/date'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

type HomeScreenTileProps = {
  totalEligibleCoins: number,
  prizes: object,
  coinsToEarnMore: number,
  expireOn: string,
  percentageCompleted: number,
  targetId: string|number
}

export const HomeScreenTile: React.FunctionComponent<HomeScreenTileProps> = (props) => {
  const { colors, isDark } = useTheme()
  const navigation = useNavigation()
  const styles = makeStyles(colors, isDark)

  const { totalEligibleCoins = 0, prizes = {}, coinsToEarnMore = 0, expireOn = '', percentageCompleted = 0, targetId } = props
  const prizeList = Object.entries(prizes).map(([key, value]) => ({ type: key, value }))

  const navigateToRoute = useRef(() => {
    navigation.navigate('TargetDetails', { goBackRoute: null, targetId })
  }).current

  const renderItem = ({ item }) => {
    switch (item.type) {
      case 'tournament':
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_prize_ticket_icon']} style={styles.TargetIconContainer} resizeMode={'cover'}
            />
            <Text numberOfLines={1} style={[styles.TargetText, { textTransform: 'uppercase' }]}>{`ticket: `}
              <Text style={styles.TargetText}>{`${item.value}`}</Text>
            </Text>
          </View>
        )
      case 'rcc':
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.TargetIconContainer} resizeMode={'cover'} />
            <Text numberOfLines={1} style={[styles.TargetText, { textTransform: 'uppercase' }]}>{`${convertNumberToCommasKLC(item.value)} `}
            <Text style={styles.TargetText} >real cash commission</Text>
            </Text>
          </View>
        )
      case 'commission':
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.TargetIconContainer} resizeMode={'contain'} />
            <Text numberOfLines={1} style={[styles.TargetText, { textTransform: 'uppercase' }]}>{`${convertNumberToCommasKLC(item.value)} `}
              <Text style={styles.TargetText} >commission</Text>
            </Text>
          </View>
        )
      case 'rcb':
        return (
          <View style={styles.TargetView}>
            <CustomImage source={images['image_cash_icon']} style={styles.TargetIconContainer} resizeMode={'cover'} />
            <Text numberOfLines={1} style={[styles.TargetText, { textTransform: 'uppercase' }]}>{`${convertNumberToCommasKLC(item.value)} `}
              <Text style={styles.TargetText} >real cash bonus</Text>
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
          <CustomImage source={images['active_target_tag']} resizeMode={'cover'} style={styles.ActiveIcon}/>
        </View>
        <View style={styles.Header}>
          <View style={styles.ExpiryContainer}>
            <Text style={styles.ExpiryText}> {`Expiring in `}
              <Text style={styles.HighlightedText}>{getTimeLeft(expireOn)}</Text>
            </Text>
          </View>
          <View style={styles.CoinsContainer}>
            <CustomImage source={images['image_coins_stack']} resizeMode={'contain'} style={styles.CoinIcon} />
            <Text style={styles.CoinText}>{`Eligible Coins: ${totalEligibleCoins}`}</Text>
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
          <ProgressBar progressPercentage={percentageCompleted || 0} progressBackgroundColor={colors.palette.blue385} />
          <View style={styles.ProgressContentContainer}>
            <Text style={styles.EarnText}>
              {`${percentageCompleted}% completed. Earn`}
            </Text>
            <CustomImage resizeMode={'contain'} source={images['money_coin']} style={styles.InProgressMoneyCoin} />
            <Text style={styles.InProgressMoreCoinText}>
              {`${coinsToEarnMore} more coins `}
            </Text>
            <Text style={styles.EarnText}>
              to win prize.
            </Text>
          </View>
        </View>
      </CustomImageBackground>
    </CustomTouchableOpacity>
  )
}
