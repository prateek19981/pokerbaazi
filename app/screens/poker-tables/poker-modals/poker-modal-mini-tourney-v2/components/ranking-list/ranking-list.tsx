import {
  DEFAULT_DYNAMIC_DATA,
  GameState,
  ICombinedPrizeListData,
  IDynamicLobbyData,
  IPrizeListData,
  IRankListData
} from '@baazi-games/connector-services'
import { Device } from '@baazi-games/rn-utils-device'

import { CustomFastText, CustomFlashList, GenericErrorLottie } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { images } from '@utils'
import React, { FunctionComponent, JSX, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { FadeIn, FadeInDown } from 'react-native-reanimated'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { ITourneyHeaderData } from '../../poker-modal-mini-tourney-v2.props.ts'
import { RankingListRow } from '../ranking-list-row/ranking-list-row'
import { ITEM_HEIGHT } from '../ranking-list-row/ranking-list-row.styles'
import { TabLoader } from '../tab-loader/tab-loader'
import { styles } from './ranking-list.styles'

const EmptyList = (): JSX.Element => (
  <GenericErrorLottie
    containerStyle={styles.EmptyListContainer}
    detail={'No players found'}
    lottieSource={images.image_no_chats}
    isLottie={false}
    isImage={true}
  />
)

const ItemSeparator = (): JSX.Element => (
  <View style={styles.ItemSeparator} />
)

const ListHeader = ({ isBounty }): JSX.Element => (
  <View style={styles.ListHeader}>
    <CustomFastText style={styles.RankHeader}>Rank</CustomFastText>
    <CustomFastText style={styles.NameHeader}>Name</CustomFastText>
    <CustomFastText style={styles.ChipHeader}>Chip-stack</CustomFastText>
    {isBounty && <CustomFastText style={styles.BountyHeader}>Bounty</CustomFastText>}
  </View>
)

const getIsSelfUser = (userNickname: string, userName: string | undefined): boolean => {
  const indexOfReentry = userName?.indexOf('(') || -1
  return (
    userName?.toLowerCase() === userNickname.toLowerCase() ||
    (indexOfReentry > 0 && userName?.substring(0, indexOfReentry).toLowerCase() === userNickname.toLowerCase())
  )
}

const RankRowContainer = Device.isIOS ? Reanimated.View : View

interface RankingListProps {
  tourneyHeaderData: ITourneyHeaderData
  openTableWithUserId: (userId: number) => Promise<void>
}

export const RankingList: FunctionComponent<RankingListProps> = memo((props) => {
  const { openTableWithUserId, tourneyHeaderData } = props

  const dynamicLobbyData: IDynamicLobbyData = ((tourneyHeaderData.tourneyLobby?.dynamicLobbyData || DEFAULT_DYNAMIC_DATA) as IDynamicLobbyData)

  const [selfItem, setSelfItem] = useState<IRankListData | null | undefined>(null)
  const [loading, setLoading] = useState(true)
  const [rankList, setRankList] = useState<IRankListData[]>([])
  const [prizeList, setPrizeList] = useState<IPrizeListData[]>([])

  const store = useStores()
  const isFinished = useMemo(() => Number(dynamicLobbyData?.tournamentStatus) === TOURNEY_LIST_STATUS.FINISHED, [dynamicLobbyData?.tournamentStatus])

  const playerItemUserIndex: number = useMemo(() => {
    if (rankList?.length) {
      return rankList.findIndex((item: IRankListData) =>
        getIsSelfUser(store.AuthStore.userNickname || '', item.userName ? String(item.userName) : '')
      )
    }
    return -1
  }, [rankList])

  const renderItem = useCallback(({ item }: { item: IRankListData }): JSX.Element => {
    const isHighlight = getIsSelfUser(store.AuthStore.userNickname || '', item.userName || '')

    let userPrize: IPrizeListData | null | undefined = null
    const isBusted = item.status === 0

    const showUserPrize =
        isFinished || (isBusted && !dynamicLobbyData?.isLateRegistrationActive && item.rank <= (prizeList?.length || 0))
    if (showUserPrize) {
      userPrize = prizeList?.length ? prizeList?.find((prize: IPrizeListData) => item.rank === prize.rank) : null
    }

    const showTableIcon = !userPrize && !isBusted

    if (
      (dynamicLobbyData?.tournamentStatus === TOURNEY_LIST_STATUS.REGISTERING || dynamicLobbyData?.tournamentStatus === TOURNEY_LIST_STATUS.LATE_REG) &&
        !(item.walletAmount > 0) &&
        !isBusted
    ) {
      item.walletAmount = dynamicLobbyData?.startingStack || 0
    }

    const gameState: GameState | undefined = tourneyHeaderData?.table?.c?.gameState
    const walletAmount = PokerGameUtils.getFormattedGameBalance(
      item.walletAmount,
      gameState?.gameBigBlind,
      tourneyHeaderData?.table?.isStackBB,
      true
    )

    return (
      <RankingListRow
        item={item}
        isHighlight={isHighlight}
        isBounty={dynamicLobbyData?.isBounty ?? false}
        walletAmount={walletAmount}
        showTableIcon={showTableIcon}
        userPrize={userPrize}
        isBusted={isBusted}
        openTableWithUserId={openTableWithUserId}
      />
    )
  }, [isFinished, dynamicLobbyData?.isLateRegistrationActive, dynamicLobbyData?.tournamentStatus, dynamicLobbyData?.isBounty, dynamicLobbyData?.startingStack, prizeList, tourneyHeaderData?.table, openTableWithUserId])

  const StickySelfRow = useMemo(() => {
    if (selfItem) {
      return (
        <RankRowContainer entering={Device.isIOS ? FadeInDown : undefined} style={styles.StickyContainer}>
          {renderItem({ item: selfItem })}
        </RankRowContainer>
      )
    }
    return null
  }, [renderItem, selfItem])

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    const currentUserIndex = viewableItems.findIndex((item: { item: { userName: string } }) =>
      getIsSelfUser(store.AuthStore.userNickname || '', item.item?.userName || '')
    )
    if (currentUserIndex > -1) {
      setSelfItem(null)
    } else {
      if (playerItemUserIndex > -1) {
        setSelfItem(rankList?.[playerItemUserIndex])
      } else {
        setSelfItem(null)
      }
    }
  }, [playerItemUserIndex, rankList])

  const getData = useRef(async () => {
    setLoading(true)
    const tourneyLobby = tourneyHeaderData?.tourneyLobby
    if (tourneyLobby) {
      const result = await Promise.all([
        new Promise((resolve) => tourneyLobby.getRankListNew().then(resolve)),
        new Promise((resolve) => tourneyLobby.getPrizeListNew().then(resolve))
      ])
      if (result) {
        const rankListResult = result[0] as IRankListData[]
        const prizeListResult = result[1] as ICombinedPrizeListData
        setRankList(rankListResult?.length ? rankListResult : [])
        setPrizeList(prizeListResult?.prizeList || [])
      }
    }
    setLoading(false)
  }).current

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <ListHeader isBounty={dynamicLobbyData?.isBounty} />
      {loading
        ? (
          <TabLoader />
        )
        : (
          <Reanimated.View entering={FadeIn}>
            <CustomFlashList
              initialScrollIndex={playerItemUserIndex > 5 ? playerItemUserIndex - 2 : 0}
              data={rankList?.length ? rankList : []}
              renderItem={renderItem}
              estimatedItemSize={ITEM_HEIGHT}
              keyExtractor={(item, index) => item.userName + index}
              ListEmptyComponent={EmptyList}
              ItemSeparatorComponent={ItemSeparator}
              containerStyle={styles.ListContainer}
              contentContainerStyle={styles.FlashListContentContainer}
              onViewableItemsChanged={onViewableItemsChanged}
            />
          </Reanimated.View>
        )}
      {StickySelfRow}
    </>
  )
})
