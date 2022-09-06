import React from 'react'
import { View, ViewStyle } from 'react-native'

import { CardView, CustomImage, CustomText } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { Icon, useTheme } from '@theme'

import { makeStyles } from './tournament-list-item.styles'

export const TournamentListItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { rank, buyIn, startGameTime, tournamentName, winLoss, onItemPress } = props
  const isWinning = +winLoss > 0

  const displayConfig = [
    {
      key: 'totalBuyIn',
      imageSource: images['image_cash'],
      label: 'Total Buy-in',
      value: convertNumberToCommasKLC(buyIn, true),
      style: { flex: 1, alignItems: 'flex-start' },
      showIcon: false
    },
    {
      key: 'profitLoss',
      imageSource: null,
      label: 'Profit/Loss',
      value: convertNumberToCommasKLC(winLoss, true),
      style: { flex: 1, alignItems: 'center' },
      showIcon: true
    },
    {
      key: 'rank',
      imageSource: null,
      label: 'Rank',
      value: rank,
      style: { flex: 1, alignItems: 'center' },
      showIcon: false
    }
  ]

  return (
    <CardView style={styles.Container} isTouchable={true} onPress={onItemPress}>
      <View style={styles.HeaderContainer}>
        <CustomText numberOfLines={1} style={styles.TourneyName}>{tournamentName}</CustomText>
        <View style={styles.TimeIconContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <CustomText style={styles.StartDate}>{formatDate(startGameTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
        </View>
      </View>
      <View style={styles.ContentContainer}>
        {displayConfig.map((item) => {
          return (
            <View key={item.key} style={item.style as ViewStyle}>
              <View style={styles.DataItemContainer}>
                {item.imageSource ? <CustomImage style={styles.DataItemImage} source={item.imageSource} /> : null}
                <CustomText style={styles.DataItemValue}>{item.value}</CustomText>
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
