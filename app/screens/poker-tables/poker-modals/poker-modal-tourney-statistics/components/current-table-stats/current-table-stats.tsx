import React, { JSX, memo } from 'react'
import { FlatList, View } from 'react-native'
import { styles } from './current-table-stats.styles'
import { CustomFastText, CustomImage, CustomTouchableOpacity } from '@components'
import Reanimated, { FadeIn } from 'react-native-reanimated'
import { colors } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'
import { ICurrentTableStatsData } from '../../../../poker-table-main/utils'
import { getImage, getLbRankImage } from '@assets'

const tableHeader = ['Seat', 'Rank', 'Username', 'POY Points', 'Total Winnings']

const RowHeader = (): JSX.Element => (
  <View style={styles.TableHeaderContainer}>
    <View style={[styles.FieldCell, styles.SeatContainer]}>
      <CustomFastText style={[styles.TitleText, styles.SeatText]}>{tableHeader[0]}</CustomFastText>
    </View>
    <View style={[styles.FieldCell, styles.RankContainer]}>
      <CustomFastText style={[styles.TitleText, styles.RankText]}>{tableHeader[1]}</CustomFastText>
    </View>
    <View style={[styles.FieldCell, styles.UsernameContainer]}>
      <CustomFastText style={[styles.TitleText, styles.UsernameText]}>{tableHeader[2]}</CustomFastText>
    </View>
    <View style={[styles.FieldCell, styles.POYPointsContainer]}>
      <CustomFastText style={[styles.TitleText, styles.POYPointsText]}>{tableHeader[3]}</CustomFastText>
    </View>
    <View style={[styles.FieldCell, styles.WinningsContainer]}>
      <CustomFastText style={[styles.TitleText, styles.WinningsTextLabel]}>{tableHeader[4]}</CustomFastText>
    </View>
  </View>
)

interface ITablePlayerRowProps {
  data: ICurrentTableStatsData
  indexRow: number
  onUserPress: (userId: number) => void
}

const TablePlayerRow = memo((props: ITablePlayerRowProps) => {
  const { data, indexRow, onUserPress } = props
  const color = data.isCurrentUser ? colors.palette.yellow85 : colors.palette.white

  const isPodium = [1, 2, 3].includes(Number(data.rank))
  const lbRankImage = getLbRankImage(Number(data.rank))

  const onPress = (): void => {
    onUserPress?.(data.userId || 0)
  }

  return (
    <CustomTouchableOpacity key={`row-${data.userId}`} onPress={onPress} style={[styles.FieldContainer, indexRow === 0 ? styles.FieldContainerTopRow : {}]}>
      <View style={[styles.FieldCell, styles.SeatContainer]}>
        <CustomFastText style={[styles.RowInfoText, styles.SeatText, { color }]}>{`#${data.seatNo}`}</CustomFastText>
      </View>
      <View style={[styles.FieldCell, styles.RankContainer]}>
        {(isPodium && lbRankImage)
          ? (
            <CustomImage source={lbRankImage} style={styles.PodiumRankImage} contentFit={'contain'} />
          )
          : (
            <CustomFastText style={[styles.RowInfoText, styles.RankText, { color }]}>{data.rank || '-'}</CustomFastText>
          )}
      </View>
      <View style={[styles.FieldCell, styles.UsernameContainer]}>
        <CustomFastText style={[styles.RowInfoText, styles.UsernameText, { color }]} numberOfLines={1}>
          {data.username}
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
      <View style={[styles.FieldCell, styles.POYPointsContainer]}>
        <CustomFastText style={[styles.RowInfoText, styles.POYPointsText, { color }]} numberOfLines={1}>
          {data.poyPoints || 'NA'}
        </CustomFastText>
      </View>
      <View style={[styles.FieldCell, styles.WinningsContainer]}>
        {data.lifetimeWinnings
          ? (
            <CustomImage style={styles.MoneyIcon} source={images.image_games_tournament_entry} />
          )
          : null
        }
        <CustomFastText style={[styles.RowInfoText, styles.WinningsText]}>
          {data.lifetimeWinnings
            ? `₹${convertNumberToCommasKLC(data.lifetimeWinnings || '-', true, false)}`
            : '-'
          }
        </CustomFastText>
      </View>
    </CustomTouchableOpacity>
  )
})

export interface ICurrentTableStatsProps {
  data: ICurrentTableStatsData[]
  onUserPress: (userId: number) => void
}

export const CurrentTableStats = memo((props: ICurrentTableStatsProps) => {
  const { data = [], onUserPress } = props

  return (
    <Reanimated.View entering={FadeIn} style={styles.Container}>
      <View style={styles.ContentContainer}>
        <RowHeader />
        <FlatList
          style={styles.RowContainer}
          horizontal={false}
          showsVerticalScrollIndicator={false}
          data={data || []}
          renderItem={({ item, index }) => <TablePlayerRow data={item} indexRow={index} onUserPress={onUserPress} />}
        />
      </View>
    </Reanimated.View>
  )
})
