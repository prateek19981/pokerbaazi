import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomShadowedView, CustomFastText, CustomTouchableOpacity, Icon } from '@components'
import { convertNumberToCommasKLC, formatDate, images, DATE_FORMAT } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './open-face-hand-history-card.styles'
import { getImage } from '@assets'

export const OFPHandHistoryCard = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { totalBuyIn, profitLoss, dateTime, totalPlayedHands, pointValue, customStyle, onItemPress, children } = props
  const isWinning = +profitLoss > 0

  const displayConfig = [
    {
      key: 'totalBuyIn',
      imageSource: images.image_games_tournament_entry,
      label: 'Total Buy-in',
      value: convertNumberToCommasKLC(totalBuyIn, true),
      style: { flex: 1 },
      showTotalBuyinIcon: true
    },
    {
      key: 'profitLoss',
      imageSource: null,
      label: 'Profit/Loss',
      value: convertNumberToCommasKLC(profitLoss, true),
      style: { flex: 1 },
      showProfitLossIcon: true
    }
  ]

  return (
    <CustomShadowedView>
      <CustomTouchableOpacity activeOpacity={0.8} style={[styles.Container, customStyle]} onPress={onItemPress}>
        {children}
        <View style={styles.HeaderContainer}>
          <View style={styles.Row}>
            {pointValue
              ? (
                <View style={styles.Row}>
                  <CustomImage source={images.image_games_chip} height={14} width={14} />
                  <CustomFastText style={styles.HeadingText}>{pointValue}</CustomFastText>
                </View>
              )
              : null}
            {totalPlayedHands
              ? (
                <View style={[styles.TotalPlayedHandsContainer, styles.Row]}>
                  <CustomImage source={getImage('image_cards_hand_history_ofp')} style={styles.CardsIcon} height={14} width={14} />
                  <CustomFastText style={styles.HeadingText}>{`${totalPlayedHands} Hand(s)`}</CustomFastText>
                </View>
              )
              : null}
          </View>
          {dateTime
            ? (
              <View style={styles.TimeIconContainer}>
                <CustomFastText style={styles.StartDate}>{`${formatDate(dateTime, DATE_FORMAT.DD_MMM_H_MM_A)}`}</CustomFastText>
              </View>
            )
            : null}
        </View>
        <View style={styles.DividerContainer}>
          <View style={styles.DashedDivider} />
        </View>
        <View style={styles.ContentContainer}>
          {displayConfig.map((item) => (
            <View key={item.key} style={item.style}>
              <View style={styles.DataItemContainer}>
                <View>
                  {item.showTotalBuyinIcon
                    ? (
                      <View style={styles.DataItemIconPadding}>
                        <CustomImage style={styles.DataItemImage} source={item.imageSource} />
                      </View>
                    )
                    : null}
                  {item.showProfitLossIcon
                    ? (
                      <View style={[styles.ProfitLossIconPadding, isWinning ? styles.ProfitAmountColor : styles.LossAmountColor]}>
                        <Icon
                          name={isWinning ? 'profit' : 'loss'}
                          color={isWinning ? colors.palette.green04A : colors.palette.redA00}
                          style={styles.DataItemIcon}
                        />
                      </View>
                    )
                    : null}
                </View>
                <View>
                  {item.key === 'profitLoss'
                    ? (
                      <CustomFastText
                        style={[styles.DataItemValue, { color: isWinning ? colors.palette.green04A : colors.palette.redA00 }]}
                      >
                        {isWinning ? '+' + item.value : item.value}
                      </CustomFastText>
                    )
                    : (
                      <CustomFastText style={styles.DataItemValue}>{item.value}</CustomFastText>
                    )}
                  <CustomFastText style={styles.DataItemLabel}>{item.label}</CustomFastText>
                </View>
              </View>
            </View>
          ))}
        </View>
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}
