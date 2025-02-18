import { GameState, IDynamicLobbyData, IPrizeListData, IRankListData } from '@baazi-games/connector-services'
import { Device } from '@baazi-games/rn-utils-device'

import { CustomFastText, CustomFlashList, GenericErrorLottie } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { images } from '@utils'
import React, { FunctionComponent, JSX, memo, useCallback, useMemo, useState } from 'react'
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
  onTablePress: (roomId?: string) => Promise<void>
  isLoading: boolean
  dynamicLobbyData: IDynamicLobbyData | null | undefined
  rankListData: IRankListData[]
  prizeListData: IPrizeListData[]
  tourneyHeaderData: ITourneyHeaderData
}

export const RankingList: FunctionComponent<RankingListProps> = memo((props) => {
  const { onTablePress, tourneyHeaderData, rankListData, prizeListData, dynamicLobbyData, isLoading } = props

  const [selfItem, setSelfItem] = useState<IRankListData | null | undefined>(null)

  const store = useStores()
  const isFinished = useMemo(() => Number(dynamicLobbyData?.tournamentStatus) === TOURNEY_LIST_STATUS.FINISHED, [dynamicLobbyData?.tournamentStatus])

  const playerItemUserIndex: number = useMemo(() => {
    if (rankListData?.length) {
      return rankListData.findIndex((item: IRankListData) =>
        getIsSelfUser(store.AuthStore.userNickname || '', item.userName ? String(item.userName) : '')
      )
    }
    return -1
  }, [rankListData])

  const renderItem = useCallback(({ item }: { item: IRankListData }): JSX.Element => {
    const isHighlight = getIsSelfUser(store.AuthStore.userNickname || '', item.userName || '')

    let userPrize: IPrizeListData | null | undefined = null
    const isBusted = item.status === 0

    const showUserPrize =
        isFinished || (isBusted && !dynamicLobbyData?.isLateRegistrationActive && item.rank <= (prizeListData?.length || 0))
    if (showUserPrize) {
      userPrize = prizeListData?.length ? prizeListData?.find((prize: IPrizeListData) => item.rank === prize.rank) : null
    }

    const showTableIcon = !userPrize && !isBusted && !!item.roomId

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
        onTablePress={onTablePress}
      />
    )
  }, [isFinished, dynamicLobbyData?.isLateRegistrationActive, dynamicLobbyData?.tournamentStatus, dynamicLobbyData?.isBounty, dynamicLobbyData?.startingStack, prizeListData, tourneyHeaderData?.table, onTablePress])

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
        setSelfItem(rankListData?.[playerItemUserIndex])
      } else {
        setSelfItem(null)
      }
    }
  }, [playerItemUserIndex, rankListData])

  return (
    <>
      <ListHeader isBounty={dynamicLobbyData?.isBounty} />
      {isLoading
        ? (
          <TabLoader />
        )
        : (
          <Reanimated.View entering={FadeIn}>
            <CustomFlashList
              initialScrollIndex={playerItemUserIndex > 5 ? playerItemUserIndex - 2 : 0}
              data={rankListData?.length ? rankListData : []}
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
