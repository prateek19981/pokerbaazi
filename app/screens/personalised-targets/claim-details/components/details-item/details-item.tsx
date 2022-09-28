import React, { memo } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'

import { useTheme } from '@theme'
import { GameVariantColorPresets, GameVariants } from '@constants'
import { CardView, CustomImage, CustomText } from '@components'

import { makeStyles } from './details-item.styles'

export interface DetailsItemProps {
  isEnd: boolean
  fromDate: string
  toDate: string
  coins: number
  gameType: number
  blinds: string
  index: number
}

const GameTypeBadge = (props: any) => {
  const { styles, gameId } = props
  const label = (GameVariants[gameId] || GameVariants[1]).toUpperCase()

  return (
    <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
      <CustomText style={styles.GameTypeBadgeText}>{label}</CustomText>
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
          <View style={styles.InactiveIndicator}></View>
          {!isEnd && <View style={styles.InactiveLineIndicator} />}
        </View>
        <View style={styles.RightComponent}>
          <View style={styles.DateContainer}>
            <View>
              <CustomText style={styles.Date}>
                {formatDate(fromDate, DATE_FORMAT.Do_MMM)} {formatDate(fromDate, DATE_FORMAT.YYYY)} | {formatDate(fromDate, DATE_FORMAT.HH)}
                :{formatDate(fromDate, DATE_FORMAT.MM)}
              </CustomText>
            </View>
            <View style={styles.DateDivider}></View>
            <View>
              <CustomText style={styles.Date}>
                {formatDate(toDate, DATE_FORMAT.Do_MMM)} {formatDate(toDate, DATE_FORMAT.YYYY)} | {formatDate(toDate, DATE_FORMAT.HH)}:
                {formatDate(toDate, DATE_FORMAT.MM)}{' '}
              </CustomText>
            </View>
          </View>
          <View style={styles.Container}>
            <CardView isTouchable={false} shadowRatio={0.1} style={styles.CardView}>
              <View style={styles.CoinsContainer}>
                <View style={styles.ImageContainer}>
                  <CustomImage source={images['target_coins']} style={styles.TargetCoinImage} />
                  <CustomText style={styles.Heading}>{convertNumberToCommasKLC(coins)}</CustomText>
                </View>

                <CustomText style={styles.SubHeading}>Coins Earned</CustomText>
              </View>
              <View style={styles.Divider}></View>
              <View style={styles.CoinsContainer}>
                <View style={styles.ImageContainer}>
                  <CustomImage source={images['blinds_icon']} style={styles.TargetCoinImage} />
                  <CustomText style={styles.Blinds}>{blinds}</CustomText>
                </View>
                <CustomText style={styles.SubHeading}>Blinds</CustomText>
              </View>
            </CardView>
            <GameTypeBadge gameId={gameType} styles={styles} />
          </View>
        </View>
      </View>
    </>
  )
}

export const DetailItem: React.FunctionComponent<DetailsItemProps> = memo(DetailsItem)
