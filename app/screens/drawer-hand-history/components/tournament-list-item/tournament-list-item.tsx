import React from 'react'
import { View, ViewStyle } from 'react-native'

import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchableOpacity, Icon } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './tournament-list-item.styles'

export const TournamentListItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { rank, buyIn, startGameTime, tournamentName, winLoss, onItemPress } = props
  const isWinning = +winLoss > 0

  const displayConfig = [
    {
      key: 'totalBuyIn',
      imageSource: images.image_games_tournament_entry,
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
    <CustomShadowedView>
      <CustomTouchableOpacity style={styles.Container} onPress={onItemPress}>
      <View style={styles.HeaderContainer}>
        <CustomFastText numberOfLines={1} style={styles.TourneyName}>{tournamentName}</CustomFastText>
        <View style={styles.TimeIconContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <CustomFastText style={styles.StartDate}>{formatDate(startGameTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomFastText>
        </View>
      </View>
      <View style={styles.ContentContainer}>
        {displayConfig.map((item) => {
          return (
            <View key={item.key} style={item.style as ViewStyle}>
              <View style={styles.DataItemContainer}>
                {item.imageSource ? <CustomImage style={styles.DataItemImage} source={item.imageSource} /> : null}
                <CustomFastText style={styles.DataItemValue}>{item.value}</CustomFastText>
                {item.showIcon ? <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} style={styles.DataItemIcon} /> : null}
              </View>
              <CustomFastText style={styles.DataItemLabel}>{item.label}</CustomFastText>
            </View>
          )
        })}
        <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />
      </View>
    </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}
