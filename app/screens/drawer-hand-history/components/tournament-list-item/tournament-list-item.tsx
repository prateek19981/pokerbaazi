import React from 'react'
import { View } from 'react-native'

import { CardView, CustomImage, CustomText } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { Icon, useTheme } from '@theme'

import { makeStyles } from './tournament-list-item.styles'

export const TournamentListItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { rank, buyIn, startGameTime, tournamentName, winLoss, onItemPress } = props
  const isWinning = +winLoss > 0

  return (
    <CardView style={styles.ItemContainer} isTouchable={true} onPress={onItemPress}>
      <View style={styles.ItemHeader}>
        <CustomText numberOfLines={1} style={styles.HeaderLeftText}>{tournamentName}</CustomText>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <CustomText style={styles.HeaderRightText}>{formatDate(startGameTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomImage style={styles.CashImage} source={images['image_cash']}/>
            <CustomText style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</CustomText>
          </View>
          <CustomText style={styles.CardInfoDescText}>Total Buy-in</CustomText>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</CustomText>
            <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} style={styles.Icon}/>
          </View>
          <CustomText style={styles.CardInfoDescText}>Winnings</CustomText>
        </View>
        <View style={styles.TextInfoWrapper}>
          <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{rank}</CustomText>
          <CustomText style={styles.CardInfoDescText}>Rank</CustomText>
        </View>
        <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />
      </View>
    </CardView>
  )
}
