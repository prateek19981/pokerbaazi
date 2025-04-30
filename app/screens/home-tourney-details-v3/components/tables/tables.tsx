import { getImage } from '@assets'
import {
  DEFAULT_BLIND_LEVEL,
  DEFAULT_DYNAMIC_DATA,
  IDynamicLobbyData,
  ITableListData
} from '@baazi-games/connector-services'
import {
  CustomFastText,
  CustomFlashList,
  CustomImage,
  CustomShadowedView,
  CustomTouchableOpacity,
  GenericErrorLottie, IconHeader,
  IconHighlightActiveTable,
  Switch
} from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/native'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useCallback, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { ContentObject, ListHeader } from '../list-header/list-header'
import { TabLoader } from '../tab-loader/tab-loader'
import { TabScreenProps } from '../tab-screen.props'

import { ITEM_HEIGHT, makeStyles } from './tables.styles'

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

export const Tables: FC<TabScreenProps> = observer((props) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [tableListData, setTableListData] = useState<ITableListData[]>([])

  const { openTableWithRoomId, tourneyDetails } = props

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA

  const {
    tournamentStatus = 0,
    currentBlindLevel = DEFAULT_BLIND_LEVEL,
    uniquePlayerCount = 0,
    reentryRebuyCount = 0,
    remainingPlayerCount = 0,
    averageStack = 0
  } = dynamicLobbyData

  const currentBigBlind: number = useMemo((): number => currentBlindLevel?.bigBlind || 0, [currentBlindLevel?.bigBlind])

  const tableListCount = convertNumberToCommasKLC(tableListData?.length || 0, false, true, true, false)
  const contents: ContentObject[] = []

  const totalEntries = uniquePlayerCount + reentryRebuyCount
  if (totalEntries > 0) {
    const totalEntriesFormatted = convertNumberToCommasKLC(totalEntries, false, true, true, false)

    if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(tournamentStatus)) {
      const remainingPlayersCount = convertNumberToCommasKLC(remainingPlayerCount, false, true, true, false)
      contents.push({
        value: `${remainingPlayersCount}/${totalEntriesFormatted}`,
        label: 'Remaining',
        image: getImage('entries_icon_v2')
      })
    } else {
      contents.push({ value: String(totalEntriesFormatted), label: 'Total Entries', image: getImage('entries_icon_v2') })
    }
  }

  contents.push({ value: String(tableListCount), label: 'Tables', image: images.image_table_link, imageStyle: styles.TableImageIconStyle })
  contents.push({ value: `${averageStack ? convertNumberToCommasKLC(averageStack, true, false, true) || '-' : '-'}`, label: 'Avg Stack', image: images.image_games_chip })

  const renderItem = useCallback(({ item }: { item: ITableListData }) => {
    const openTablesRoomIds = store.PokerTables.openTablesRoomIds
    const isOpenTable = openTablesRoomIds.includes(item.roomId)

    return (
      <CustomTouchableOpacity style={styles.ItemContainer} onPress={() => openTableWithRoomId(item.roomId)}>
        <CustomShadowedView style={styles.ItemContentContainer}>
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection="right" />}
          <View style={styles.FirstItemOfRow}>
            <View style={styles.TableCircle}>
              <CustomFastText style={styles.TableNumberText}>{item.id}</CustomFastText>
            </View>
          </View>
          <View style={styles.SecondItemOfRow}>
            <CustomImage style={styles.SecondItemOfRowIcon} source={getImage('entries_icon_v2')} contentFit={'contain'} />
            <CustomFastText style={styles.TextPrimary}>{item.playerCount}</CustomFastText>
          </View>
          <View style={styles.ThirdItemOfRow}>
            <CustomImage source={images.image_games_chip} style={styles.ThirdItemOfRowIcon} contentFit={'contain'} />
            <MinMaxComponent
              max={item.maxStake}
              min={item.minStake}
              bigBlind={currentBigBlind}
              showInBB={store.PokerTables.isBBTourneySelected}
            />
          </View>
          <IconHeader
            icon={'header-back'}
            color={colors.palette.black00}
            size={24}
            style={styles.Arrow}
          />
        </CustomShadowedView>
      </CustomTouchableOpacity>
    )
  }, [store.PokerTables.openTablesRoomIds, store.PokerTables.isBBTourneySelected, currentBigBlind, openTableWithRoomId])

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
          <Switch disabled={true} value={store.PokerTables.isBBTourneySelected} style={styles.SwitchStyle} />
        </CustomTouchableOpacity>
      </View>
    </View>
  ), [contents, onBBToggle, store.PokerTables.isBBTourneySelected])

  const getData = useRef(async () => {
    if (tourneyDetails) {
      const result = await tourneyDetails.getTableListNew()
      if (result) {
        setTableListData(result?.length ? result : [])
      }
    }
    setIsLoading(false)
  }).current

  const onRefresh = useRef(async () => {
    setIsRefreshing(true)
    await getData()
    setIsRefreshing(false)
  }).current

  useFocusEffect(useCallback(() => {
    getData()
  }, []))

  return (
    <View style={styles.Container}>
      {isLoading
        ? (
          <TabLoader />
        )
        : (
          <CustomFlashList
            isRefreshing={isRefreshing}
            onRefresh={onRefresh}
            data={tableListData?.slice() || []}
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
