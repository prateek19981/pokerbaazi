import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, formatDate, getDurationFromNow, images } from '@utils'

import { makeStyles } from './details-item.styles'
import { useTheme } from '@theme'
import { GameVariantColorPresets, GameVariants } from '@constants'
import { CardView, CustomImage } from '@components'

export interface DetailsItemProps {
  isEnd: boolean,
  fromDate: string,
  toDate: string,
  coins: number,
  gameType: number,
  blinds: string,
  index: number
}

const GameTypeBadge = (props:any) => {
  const { styles, gameId } = props
  const label = (GameVariants[gameId] || GameVariants[1]).toUpperCase()

  return (
    <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
      <Text style={styles.GameTypeBadgeText}>{label}</Text>
    </View>
  )
}

const DetailsItem: React.FunctionComponent<DetailsItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { fromDate, toDate, coins, gameType, blinds, isEnd, index } = props

  return (
    <>
    <View style={[styles.FriendReferralStage, index === 0 && styles.TopMargin]}>
        <View key={gameType + index} style={styles.AlignItemCenter}>
          <View style={styles.InactiveIndicator}>
          </View>
            {!isEnd && <View style={styles.InactiveLineIndicator} />}
        </View>
      <View style={styles.RightComponent}>
        <View style={styles.DateContainer}>
        <View>
          <Text style={styles.Date}>{formatDate(fromDate, DATE_FORMAT.Do_MMM)} {formatDate(fromDate, DATE_FORMAT.YYYY)} | {formatDate(fromDate, DATE_FORMAT.HH)}:{formatDate(fromDate, DATE_FORMAT.MM)}</Text>
        </View>
        <View style={styles.DateDivider}></View>
        <View>
        <Text style={styles.Date}>{formatDate(toDate, DATE_FORMAT.Do_MMM)} {formatDate(toDate, DATE_FORMAT.YYYY)} | {formatDate(toDate, DATE_FORMAT.HH)}:{formatDate(toDate, DATE_FORMAT.MM)} </Text>
        </View>
        </View>
        <View style={styles.Container}>
          <CardView
            isTouchable={false}
            shadowRatio={0.1}
            style={styles.CardView}
          >
            <View style={styles.CoinsContainer}>
              <View style={styles.ImageContainer}>
              <CustomImage source={images['target_coins']} style={styles.TargetCoinImage} />
                <Text style={styles.Heading}>{convertNumberToCommasKLC(coins)}</Text>
              </View>

              <Text style={styles.SubHeading}>Coins Earned</Text>
            </View>
            <View style={styles.Divider}></View>
            <View style={styles.CoinsContainer}>
              <View style={styles.ImageContainer}>
              <CustomImage source={images['blinds_icon']} style={styles.TargetCoinImage} />
                <Text style={styles.Blinds}>{blinds}</Text>
              </View>
              <Text style={styles.SubHeading}>Blinds</Text>
            </View>

          </CardView>
      <GameTypeBadge gameId={gameType} styles={styles}/>
      </View>
      </View>
    </View>
    </>
  )
}

export const DetailItem: React.FunctionComponent<DetailsItemProps> = memo(DetailsItem)
