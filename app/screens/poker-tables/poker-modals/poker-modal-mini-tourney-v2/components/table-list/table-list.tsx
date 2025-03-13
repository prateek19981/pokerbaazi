import { getImage } from '@assets'
import { ITableListData } from '@baazi-games/connector-services'
import {
  CustomFastText,
  CustomFlashList,
  CustomImage,
  CustomTouchableOpacity,
  GenericErrorLottie,
  IconHighlightActiveTable
} from '@components'
import { useStores } from '@models'
import { images } from '@utils'
import React, { FunctionComponent, JSX, memo, useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { FadeIn } from 'react-native-reanimated'
import { TTourneyDetailsV2Type } from '../../../../../../models/home-tourney-v2'
import { PokerTableViewNew } from '../../../../../../models/poker-tables/poker-table-view-new'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { TabLoader } from '../tab-loader/tab-loader'

import { ITEM_HEIGHT, styles } from './table-list.styles'

const ListHeader = (): JSX.Element => (
  <View style={styles.HeaderContainer}>
    <CustomFastText style={[styles.TableHeaderText, styles.TableHeaderTextTable]}>Table</CustomFastText>
    <CustomFastText style={[styles.TableHeaderText, styles.TableHeaderTextPlayers]}>Players</CustomFastText>
    <CustomFastText style={[styles.TableHeaderText, styles.TableHeaderTextMinMax]}>Min/Max</CustomFastText>
    <CustomFastText style={[styles.TableHeaderText, styles.TableHeaderTextArrow]} />
  </View>
)

const ItemSeparator = (): JSX.Element => <View style={styles.ItemSeparator} />

const EmptyList = (): JSX.Element => (
  <GenericErrorLottie
    containerStyle={styles.EmptyListContainer}
    detail={'No tables found'}
    lottieSource={images.image_no_chats}
    isLottie={false}
    isImage={true}
  />
)

export interface TableListProps {
  openTableWithRoomId: (roomId?: string) => void
  tourneyLobby: TTourneyDetailsV2Type | null
  table: PokerTableViewNew | null
}

export const TableList: FunctionComponent<TableListProps> = memo((props) => {
  const { openTableWithRoomId, table, tourneyLobby } = props
  const store = useStores()

  const [loading, setLoading] = useState(true)
  const [tableList, setTableList] = useState<ITableListData[]>([])

  const renderItem = useCallback(({ item }: { item: ITableListData }): JSX.Element => {
    const openTablesRoomIds = store.PokerTables.openTablesRoomIds
    const disableTableOpening = item.playerCount <= 0 || item.tableId === 0
    const tableNumber = item.id
    const isOpenTable = openTablesRoomIds.includes(item.roomId)

    const isBB = table?.isStackBB

    const minStack = PokerGameUtils.getFormattedGameBalance(item.minStake, table?.c?.gameState?.gameBigBlind, isBB, true).replace(
      'BB',
      ''
    )
    const maxStack = PokerGameUtils.getFormattedGameBalance(item.maxStake, table?.c?.gameState?.gameBigBlind, isBB, true).replace(
      'BB',
      ''
    )

    return (
      <CustomTouchableOpacity
        disabled={disableTableOpening}
        style={disableTableOpening ? styles.DisabledCardWrapper : styles.CardWrapper}
        onPress={() => { openTableWithRoomId(item.roomId) }}
      >
        <View style={styles.TableDetailsContainerTable}>
          <View style={styles.TableCircle}>
            <CustomFastText style={styles.TableNumberText}>{tableNumber}</CustomFastText>
          </View>
        </View>
        <View style={styles.TableDetailsContainerPlayers}>
          <CustomImage source={images.image_games_tournament_players} style={styles.PlayerIcon} />
          <CustomFastText style={styles.TableDetailsText}>{item.playerCount}</CustomFastText>
        </View>
        <View style={styles.TableDetailsContainerMinMax}>
          <CustomImage source={getImage('image_games_chip')} style={styles.ChipIcon} />
          <CustomFastText style={styles.TableDetailsText} numberOfLines={1}>
            {minStack}
            {isBB ? <CustomFastText style={[styles.TableDetailsText, styles.AmountBB]} numberOfLines={1}>BB</CustomFastText> : null}
            {`/${maxStack}`}
            {isBB ? <CustomFastText style={[styles.TableDetailsText, styles.AmountBB]} numberOfLines={1}>BB</CustomFastText> : null}
          </CustomFastText>
        </View>
        <View style={styles.TableDetailsContainerArrow}>
          <View style={styles.Arrow} />
        </View>
        {isOpenTable && <IconHighlightActiveTable icon={'yellow'} iconDirection={'left'} />}
      </CustomTouchableOpacity>
    )
  }, [openTableWithRoomId])

  const getData = useRef(async () => {
    setLoading(true)
    if (tourneyLobby) {
      const tableListData: ITableListData[] | undefined = await tourneyLobby.getTableListNew()
      if (tableListData?.length) {
        setTableList(tableListData)
      }
    }
    setLoading(false)
  }).current

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <ListHeader />
      {loading
        ? (
          <TabLoader />
        )
        : (
          <Reanimated.View entering={FadeIn}>
            <CustomFlashList
              data={tableList?.length ? tableList : []}
              renderItem={renderItem}
              estimatedItemSize={ITEM_HEIGHT}
              ListEmptyComponent={EmptyList}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item) => String(item.tableId)}
              containerStyle={styles.ListContainer}
              ItemSeparatorComponent={ItemSeparator}
              contentContainerStyle={styles.FlashListContentContainer}
            />
          </Reanimated.View>
        )}
    </>
  )
})
