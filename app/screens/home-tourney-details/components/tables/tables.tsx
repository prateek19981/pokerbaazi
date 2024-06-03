import React, { FC, useCallback, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomFastText,
  CustomFlashList,
  CustomImage,
  CustomImageBackground,
  CustomShadowedView,
  CustomTouchableOpacity,
  GenericErrorLottie,
  IconHighlightActiveTable,
  Switch
} from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { TOURNEY_LIST_STATUS, TourneyType } from '@constants'
import { useTheme } from '@theme'
import { TourneyDetailsType } from '../../../../models/home-tourney/tourney-details.ts'

import { ITEM_HEIGHT, makeStyles } from './tables.styles'
import { ListLoader } from '../loader/loader'
import { ContentObject, ListHeader } from '../list-header/list-header'

interface IMinMaxComponentProps {
  bigBlind: number
  min: number
  max: number
  showInBB: boolean
}

const MinMaxComponent: FC<IMinMaxComponentProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { bigBlind = 0, min = 0, max = 0, showInBB = false } = props

  if (showInBB) {
    const minStackBB = bigBlind && min >= 0 ? Math.round(Number(min) / Number(bigBlind)) || 0 : -1
    const maxStackBB = bigBlind && max >= 0 ? Math.round(Number(max) / Number(bigBlind)) || 0 : -1

    return minStackBB >= 0 && maxStackBB >= 0
      ? (
        <CustomFastText style={styles.ThirdItemOfRowText}>
          {`${minStackBB}`}
          <CustomFastText style={[styles.ThirdItemOfRowText, styles.ChipStackBBLabel]}>{'BB'}</CustomFastText>
          {`/${maxStackBB}`}
          <CustomFastText style={[styles.ThirdItemOfRowText, styles.ChipStackBBLabel]}>{'BB'}</CustomFastText>
        </CustomFastText>
      )
      : (
        <CustomFastText style={styles.ThirdItemOfRowText}>-</CustomFastText>
      )
  } else {
    const minStake = convertNumberToCommasKLC(min, true, false, true)
    const maxStake = convertNumberToCommasKLC(max, true, false, true)

    return (
      <CustomFastText style={styles.ThirdItemOfRowText}>
        {minStake}/{maxStake}
      </CustomFastText>
    )
  }
}

export interface TablesScreenProps {
  tourney: TourneyType
  openTable: FunctionType
  tourneyDetails: TourneyDetailsType
  showMainSatelliteNudge?: boolean
}

export const Tables: FC<TablesScreenProps> = observer((props) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { openTable, tourneyDetails, tourney } = props
  const { tableList, isLoading, status, remainingPlayers, currentLevel, entrants, reEntries, addOnCount } = tourneyDetails || {}
  const bigBlind = currentLevel ? Number(currentLevel.split('/')[1]) : 0

  const activeTableListLength = tableList?.filter((table: { status: number }) => table.status !== 0)?.length || 0
  const tableListCount = convertNumberToCommasKLC(activeTableListLength, false, true, true, false)
  const contents: ContentObject[] = []

  const totalEntries = Number(entrants) + Number(reEntries) + Number(addOnCount)
  if (totalEntries > 0) {
    const totalEntriesFormatted = convertNumberToCommasKLC(totalEntries, false, true, true, false)

    if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(status)) {
      const remainingPlayersCount = convertNumberToCommasKLC(remainingPlayers, false, true, true, false)
      contents.push({ value: `${remainingPlayersCount}/${totalEntriesFormatted}`, label: 'Remaining Players', image: images.image_games_tournament_players })
    } else {
      contents.push({ value: totalEntriesFormatted, label: 'Total Entries', image: images.image_games_tournament_players })
    }
  }

  contents.push({ value: tableListCount, label: 'Total Tables', image: images.image_table_link, imageStyle: styles.TableImageIconStyle })

  const renderItem = useCallback(({ item }) => {
    const tableNumber = tourney.isNGE ? item.id : (item.tableName?.split('#')[1] || 0)
    const isEmptyTable = item.status === 0

    const openTablesRoomIds = store.PokerTables.openTablesRoomIds
    const isOpenTable = openTablesRoomIds.includes(item.tableId)
    const opacity = isEmptyTable ? 0.5 : 1

    return (
      <CustomTouchableOpacity disabled={isEmptyTable} style={styles.ItemContainer} onPress={() => openTable(item.tableId)}>
        <CustomShadowedView style={[styles.ItemContentContainer, { opacity }]}>
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection="right" />}
          <View style={styles.FirstItemOfRow}>
            <CustomImageBackground source={images.image_table_link} style={styles.TableImageStyle} contentFit={'contain'}>
              <CustomFastText style={styles.FirstItemOfRowText}>{!tourney.isNGE && '# '}{tableNumber}</CustomFastText>
            </CustomImageBackground>
          </View>
          <View style={styles.SecondItemOfRow}>
            <CustomImage style={styles.SecondItemOfRowIcon} source={images.image_games_tournament_players} contentFit={'contain'} />
            <CustomFastText style={styles.TextPrimary}>{item.playerCount}</CustomFastText>
          </View>
          <View style={styles.ThirdItemOfRow}>
            <CustomImage source={images.image_games_chip} style={styles.ThirdItemOfRowIcon} contentFit={'contain'} />
            <MinMaxComponent max={item.maxStake} min={item.minStake} bigBlind={bigBlind} showInBB={store.PokerTables.isStackInBBTourney} />
          </View>
        </CustomShadowedView>
      </CustomTouchableOpacity>
    )
  }, [isDark, bigBlind, store.PokerTables.isStackInBBTourney])

  const onBBToggle = useRef(() => {
    store.PokerTables.toggleStackInBB(true)
  }).current

  const HeaderComponent = useMemo(() => (
    <View>
      <ListHeader contents={contents} containerStyle={styles.ListHeaderContainerStyle} />
      <View style={styles.HeaderContainer}>
        <View style={styles.HeaderFirstItemOfRow}>
          <CustomFastText style={styles.TextCaption}>Table No.</CustomFastText>
        </View>

        <View style={styles.HeaderSecondItemOfRow}>
          <CustomFastText style={styles.TextCaption}>Players</CustomFastText>
        </View>

        <CustomTouchableOpacity style={styles.HeaderThirdItemOfRow} onPress={onBBToggle}>
          <CustomFastText style={styles.TextCaption}>Min/Max (Stack in BB)</CustomFastText>
          <Switch disabled={true} value={store.PokerTables.isStackInBBTourney} style={styles.SwitchStyle} />
        </CustomTouchableOpacity>
      </View>
    </View>
  ), [contents, store.PokerTables.isStackInBBTourney])

  return (
    <View style={styles.Container}>
      {isLoading
        ? (
          <ListLoader />
        )
        : (
          <CustomFlashList
            data={tableList?.slice() || []}
            ListHeaderComponent={HeaderComponent}
            renderItem={renderItem}
            estimatedItemSize={ITEM_HEIGHT}
            contentContainerStyle={styles.FlatListContentContainer}
            ListEmptyComponent={() => (
              <GenericErrorLottie
                detail={'There are no tables available yet'}
                lottieSource={images.image_no_results}
                actionText={''}
                isLottie={false}
                isImage={true}
              />
            )}
          />
        )}
    </View>
  )
})
