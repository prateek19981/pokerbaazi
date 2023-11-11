import React from 'react'
import { View } from 'react-native'

import { CardView, CustomLinearGradient, CustomImage, CustomText, Icon } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { GameVariantColorPresets, GameVariants } from '@constants'

import { makeStyles } from './cash-game-list-item.styles'

export const CashGameItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const superHoldemColors = [colors.palette.orange25, colors.palette.orangeE8]

  const { blinds, buyIn, winLoss, miniGamesTypeId, startGameTime, gameName, onItemPress } = props
  const isZoomGame = gameName === 'zoom'
  const isAllInFold = gameName === 'all_in_fold'
  const isWinning = +winLoss > 0
  let stakes = 'NA'
  const [smallBlind, bigBlind] = (blinds || '').toString().split('/')
  if (smallBlind && bigBlind) {
    stakes = convertNumberToCommasKLC(smallBlind, true, false, false, false) +
      '/' + convertNumberToCommasKLC(bigBlind, true, false, false, false)
  }

  const displayConfig = [
    {
      key: 'blinds',
      imageSource: images['image_coin'],
      label: 'Blinds',
      value: stakes || 'NA',
      subValue: '',
      style: { flex: 0.7 },
      showIcon: false
    },
    {
      key: 'totalBuyIn',
      imageSource: images['image_cash'],
      label: 'Total Buy-in',
      value: convertNumberToCommasKLC(buyIn, true),
      subValue: ` (${store.PokerTables.getFormattedBalance(buyIn, bigBlind, false, true)})`,
      style: { flex: 1 },
      showIcon: false
    },
    {
      key: 'profitLoss',
      imageSource: null,
      label: 'Profit/Loss',
      value: convertNumberToCommasKLC(winLoss, true),
      subValue: ` (${store.PokerTables.getFormattedBalance(winLoss, bigBlind, false, true)})`,
      style: { flex: 1 },
      showIcon: true
    }
  ]

  return (
    <CardView isTouchable={true} style={styles.Container} onPress={onItemPress}>
      <View style={styles.HeaderContainer}>
        <View style={styles.HeaderIconContainer}>
          {miniGamesTypeId === 21
            ? <CustomLinearGradient colors={superHoldemColors} style={styles.SuperHoldemType} useAngle={true} angle={90}>
          <CustomText style={styles.SuperTag}>{GameVariants[miniGamesTypeId]}</CustomText>
        </CustomLinearGradient>
            : <CustomText style={[styles.MiniGameTypeTag, GameVariantColorPresets[miniGamesTypeId]]}>{GameVariants[miniGamesTypeId] || 'NA'}</CustomText>}
          {isZoomGame && <CustomImage source={images['image_flash_logo']} style={styles.ZoomTag} />}
          {isAllInFold && <CustomImage source={images['image_aof_tag']} style={styles.AofTag} />}
        </View>
        <View style={styles.TimeIconContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <CustomText style={styles.StartDate}>{formatDate(startGameTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
        </View>
      </View>
      <View style={styles.ContentContainer}>
        {displayConfig.map((item) => {
          return (
            <View key={item.key} style={item.style}>
              <View style={styles.DataItemContainer}>
                {item.imageSource ? <CustomImage style={styles.DataItemImage} source={item.imageSource} /> : null}
                <CustomText style={styles.DataItemValue}>{item.value}</CustomText>
                {item.subValue ? <CustomText style={styles.DataItemSubValue}>{item.subValue}</CustomText> : null}
                {item.showIcon ? <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} style={styles.DataItemIcon} /> : null}
              </View>
              <CustomText style={styles.DataItemLabel}>{item.label}</CustomText>
            </View>
          )
        })}
        <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />
      </View>
    </CardView>
  )
}
