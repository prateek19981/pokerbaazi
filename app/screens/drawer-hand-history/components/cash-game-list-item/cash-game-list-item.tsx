import React from 'react'
import { View } from 'react-native'

import { CardView, CustomImage, CustomText } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { GameVariantColorPresets, GameVariants } from '@constants'

import { makeStyles } from './cash-game-list-item.styles'

export const CashGameItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { blinds, buyIn, miniGamesTypeId, startGameTime, winLoss, gameName, onItemPress } = props
  const isZoomGame = gameName === 'zoom'
  const isWinning = +winLoss > 0
  let stakes = 'NA'
  const [smallBlind, bigBlind] = (blinds || '').toString().split("/")
  if (smallBlind && bigBlind) {
    stakes = convertNumberToCommasKLC(smallBlind, true, false, false, false) +
      "/" + convertNumberToCommasKLC(bigBlind, true, false, false, false)
  }

  return (
    <CardView isTouchable={true} style={styles.ItemContainer} onPress={onItemPress}>
      <View style={styles.ItemHeader}>
        <View style={styles.HeaderIconView}>
        <CustomText style={[styles.HeaderLeftText, GameVariantColorPresets[miniGamesTypeId]]}>{miniGamesTypeId ? GameVariants[miniGamesTypeId].toUpperCase() : 'NA'}</CustomText>
          {isZoomGame && <CustomImage source={images['image_zoom_play']} style={styles.ZoomImage} />}
        </View>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <CustomText style={styles.HeaderRightText}>{formatDate(startGameTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.BlindsTextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomImage style={styles.CoinImage} source={images['image_coin']}/>
            <CustomText style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{stakes || 'NA'}</CustomText>
          </View>
          <CustomText style={styles.CardInfoDescText}>Blinds</CustomText>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomImage style={styles.CashImage} source={images['image_cash']}/>
            <CustomText style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)} </CustomText>
            <CustomText style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(buyIn, bigBlind, false, true)})</CustomText>
          </View>
          <CustomText style={styles.CardInfoDescText}>Total Buy-in</CustomText>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</CustomText>
            <CustomText style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(winLoss, bigBlind, false, true)})</CustomText>
            <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} style={styles.Icon}/>
          </View>
          <CustomText style={styles.CardInfoDescText}>Profit/Loss</CustomText>
        </View>
        <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />
      </View>
    </CardView>
  )
}
