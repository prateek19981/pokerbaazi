import React, { JSX, memo } from 'react'
import { FlatList, View } from 'react-native'
import { styles } from './chip-leaders.styles'
import { CustomFastText, CustomImage, CustomTouchableOpacity } from '@components'
import Reanimated, { FadeIn } from 'react-native-reanimated'
import { colors } from '@theme'
import { convertNumberToCommasKLC, getFormattedPrize, images } from '@utils'
import { PokerTableViewNew } from '../../../../../../models/poker-tables/poker-table-view-new'
import { GameState, TOURNAMENT_PRIZE_TYPE } from '@baazi-games/connector-services'
import { IChipLeaderData, PokerGameUtils } from '../../../../poker-table-main/utils'
import { getImage, getLbRankImage } from '@assets'
import { translate } from '@translate'

const tableHeader = ['Rank', 'Username', 'Stack', 'POY Points', 'Payout']

const RowHeader = ({ isMultiDayChild = false, showCareerDataInTourneyStats = false }:  { isMultiDayChild: boolean; showCareerDataInTourneyStats: boolean }): JSX.Element => (
  <View style={styles.TableHeaderContainer}>
    <View style={[styles.FieldCell, styles.RankContainer]}>
      <CustomFastText style={[styles.TitleText, styles.RankText]}>{tableHeader[0]}</CustomFastText>
    </View>
    <View style={[styles.FieldCell, styles.UsernameContainer]}>
      <CustomFastText style={[styles.TitleText, styles.UsernameText]}>{tableHeader[1]}</CustomFastText>
    </View>
    <View style={[styles.FieldCell, styles.StackContainer]}>
      <CustomFastText style={[styles.TitleText, styles.StackText]}>{tableHeader[2]}</CustomFastText>
    </View>
    {showCareerDataInTourneyStats
      ? (
        <View style={[styles.FieldCell, styles.POYPointsContainer, isMultiDayChild ? styles.POYPointsContainerLast : {}]}>
          <CustomFastText style={[styles.TitleText, styles.POYPointsText]}>{tableHeader[3]}</CustomFastText>
        </View>
      )
      : null
    }
    {!isMultiDayChild
      ? (
        <View style={[styles.FieldCell, styles.PayoutContainer]}>
          <CustomFastText style={[styles.TitleText, styles.PayoutText]}>{tableHeader[4]}</CustomFastText>
        </View>
      )
      : null
    }
  </View>
)

interface IChipLeaderRowProps {
  data: IChipLeaderData
  indexRow: number
  table: PokerTableViewNew
  isPSLTourney: boolean
  prizeType: TOURNAMENT_PRIZE_TYPE
  isMultiDayChild: boolean
  onUserPress: (userId: number) => void
  showCareerDataInTourneyStats: boolean
}

const ChipLeaderRow = memo((props: IChipLeaderRowProps) => {
  const { data, indexRow, table, isPSLTourney = false, prizeType, isMultiDayChild = false, onUserPress, showCareerDataInTourneyStats } = props
  const color = data.isCurrentUser ? colors.palette.yellow85 : colors.palette.white

  const gameState: GameState | undefined = table?.c?.gameState
  const bigBlindsAmount = PokerGameUtils.getFormattedGameBalance(data.walletAmount, gameState?.gameBigBlind || 1, true, true)?.split('BB')?.[0]

  const isPodium = [1, 2, 3].includes(Number(data.rank))
  const lbRankImage = getLbRankImage(Number(data.rank))

  const onPress = (): void => {
    onUserPress?.(data.userId || 0)
  }

  return (
    <CustomTouchableOpacity key={`row-${data.userId}`} onPress={onPress} style={[styles.FieldContainer, indexRow === 0 ? styles.FieldContainerTopRow : {}, data.status === 0 ? styles.FieldContainerBusted : {}]}>
      <View style={[styles.FieldCell, styles.RankContainer]}>
        {(isPodium && lbRankImage)
          ? (
            <CustomImage source={lbRankImage} style={styles.PodiumRankImage} contentFit={'contain'} />
          )
          : (
            <CustomFastText style={[styles.RowInfoText, styles.RankText, { color }]}>{data.rank}</CustomFastText>
          )}
      </View>
      <View style={[styles.FieldCell, styles.UsernameContainer]}>
        <CustomFastText style={[styles.RowInfoText, styles.UsernameText, { color }]} numberOfLines={1}>
          {data.userName}
        </CustomFastText>
        {data.location
          ? (
            <CustomFastText style={[styles.RowInfoText, styles.LocationText]} numberOfLines={1}>
              {data.location}
            </CustomFastText>
          )
          : null
        }
      </View>
      <View style={[styles.FieldCell, styles.StackContainer]}>
        {data.status === 0
          ? (
            <CustomFastText style={[styles.RowInfoText, styles.StackText, styles.EliminatedText]}>
              {'Eliminated'}
            </CustomFastText>
          )
          : (
            <>
              <CustomFastText style={[styles.RowInfoText, styles.StackText, { color }]}>
                {`${bigBlindsAmount}`}
                <CustomFastText style={[styles.RowInfoText, styles.StackText, styles.BBText, { color }]}>
                  {'BB'}
                </CustomFastText>
              </CustomFastText>
              <CustomFastText style={[styles.RowInfoText, styles.StackText, { color }]}>
                {`(${convertNumberToCommasKLC(data.walletAmount, true, false)})`}
              </CustomFastText>
            </>
          )}
      </View>
      {showCareerDataInTourneyStats
        ? (
          <View style={[styles.FieldCell, styles.POYPointsContainer, isMultiDayChild ? styles.POYPointsContainerLast : {}]}>
            <CustomFastText style={[styles.RowInfoText, styles.POYPointsText, { color }]} numberOfLines={1}>
              {data.poyPoints || 'NA'}
            </CustomFastText>
          </View>
        )
        : null
      }
      {!isMultiDayChild
        ? (
          <View style={[styles.FieldCell, styles.PayoutContainer]}>
            {!isPSLTourney && (data.isPrizeTicket || data.prize) ? <CustomImage style={styles.MoneyIcon} source={data.isPrizeTicket ? getImage('tournament_ticket') : images.image_games_tournament_entry} /> : null}
            <CustomFastText style={[styles.RowInfoText, styles.PayoutText, { color }]}>
              {data.isPrizeTicket
                ? translate('tourney.ticket')
                : data.prize
                  ? `${getFormattedPrize(+data.prize, prizeType,  false, true, false)}`
                  : '-'
              }
            </CustomFastText>
          </View>
        )
        : null
      }
    </CustomTouchableOpacity>
  )
})

export interface IChipLeaderProps {
  data: IChipLeaderData[]
  selfData: IChipLeaderData | null
  table: PokerTableViewNew
  isPSLTourney: boolean
  prizeType: TOURNAMENT_PRIZE_TYPE
  isMultiDayChild: boolean
  onUserPress: (userId: number) => void
  showCareerDataInTourneyStats: boolean
}

export const ChipLeaders = memo((props: IChipLeaderProps) => {
  const { data = [], selfData = null, table, isPSLTourney, prizeType, isMultiDayChild, onUserPress, showCareerDataInTourneyStats } = props

  return (
    <Reanimated.View entering={FadeIn} style={styles.Container}>
      <View style={styles.ContentContainer}>
        <RowHeader isMultiDayChild={isMultiDayChild} showCareerDataInTourneyStats={showCareerDataInTourneyStats} />
        <FlatList
          style={styles.RowContainer}
          contentContainerStyle={styles.RowContentContainer}
          horizontal={false}
          showsVerticalScrollIndicator={false}
          data={data || []}
          renderItem={({ item, index }) => <ChipLeaderRow data={item} indexRow={index} table={table} isPSLTourney={isPSLTourney} prizeType={prizeType} isMultiDayChild={isMultiDayChild} onUserPress={onUserPress} showCareerDataInTourneyStats={showCareerDataInTourneyStats} />}
        />
        {selfData
          ? (
            <View style={styles.SelfRowContainer}>
              <ChipLeaderRow data={selfData} indexRow={0} table={table} isPSLTourney={isPSLTourney} prizeType={prizeType} isMultiDayChild={isMultiDayChild} onUserPress={onUserPress} showCareerDataInTourneyStats={showCareerDataInTourneyStats} />
            </View>
          )
          : null}
      </View>
    </Reanimated.View>
  )
})
