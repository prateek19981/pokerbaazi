import React, { JSX, memo } from 'react'
import { styles } from './poker-modal-stats-game-results.styles'
import { CustomFastText, CustomView, GenericErrorLottie } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'
import { FlatList } from '@utils'
import { translate } from '@translate'
import { PokerGameUtils } from '../../../../../poker-tables/poker-table-main/utils'
import { ACTIVE_AVATAR } from '@constants'
import { StatsDataRef } from '../../poker-modal-stats.props'

interface UserProfitLossListInterface {
  username: string
  profit: number
  buyIn: number
  playerCount: number
  avatarId: string
  avatarExternalImage: string
  activeAvatar: ACTIVE_AVATAR
}

interface ActivePlayersProps {
  username: string
  sortedProfitList: Array<UserProfitLossListInterface>
  userTotalCount: number
  gameBigBlind: number
  isStackBB: boolean
}

const ListHeaderComponent = (): JSX.Element => (
  <CustomView style={styles.ActivePlayersListHeaderContainer}>
    <CustomFastText numberOfLines={1} style={[styles.HeaderText, styles.PlayerText]}>Player</CustomFastText>
    <CustomFastText numberOfLines={1} style={[styles.HeaderText, styles.BuyinText]}>Buy-In</CustomFastText>
    <CustomFastText numberOfLines={1} style={[styles.HeaderText, styles.WinningsText]}>Winnings</CustomFastText>
  </CustomView>
)

const ItemSeparatorComponent = (): JSX.Element => (
  <CustomView style={styles.ListSeparator} />
)

const ActivePlayers = (props: ActivePlayersProps): JSX.Element => {
  const { username, sortedProfitList, userTotalCount, gameBigBlind, isStackBB } = props

  const renderListItem = ({ item }: { item: UserProfitLossListInterface; index: number }): JSX.Element => {
    const multipleUsernameString = `${username.toLowerCase()}(`
    const isSelf =
      String(item.username).toLowerCase() === String(username).toLowerCase() ||
      String(item.username).toLowerCase().indexOf(multipleUsernameString) >= 0

    const customWinningsColorStyle = {
      color: item?.profit > 0 ? colors.palette.green2CB : item?.profit < 0 ? colors.palette.red4C : colors.palette.white
    }

    return (
      <CustomView style={styles.ActivePlayersListItemContainer}>
        <CustomFastText numberOfLines={1} style={[styles.ContentText, styles.ActivePlayerName, isSelf && styles.SelfPlayerText]}>{item?.username}</CustomFastText>
        <CustomFastText numberOfLines={1} style={[styles.ContentText, styles.ActivePlayerBuyInAmt, isSelf && styles.SelfBuyInAmount]}>
          {String(PokerGameUtils.getFormattedGameBalance(item.buyIn, gameBigBlind, isStackBB)).split('BB')[0]}
          {isStackBB
            ? (
              <CustomFastText numberOfLines={1} style={[styles.ContentText, styles.ActivePlayerBuyInAmt, isSelf && styles.SelfBuyInAmount, styles.BBStack]}>
                {'BB'}
              </CustomFastText>
            )
            : null
          }
        </CustomFastText>
        <CustomFastText numberOfLines={1} style={[styles.ContentText, styles.ActivePlayerWinningsBB, customWinningsColorStyle, isSelf && styles.SelfPlayerText]}>
          {item?.profit > 0 ? '+' : ''}
          {String(PokerGameUtils.getFormattedGameBalance(item.profit, gameBigBlind, isStackBB)).split('BB')[0]}
          {isStackBB
            ? (
              <CustomFastText numberOfLines={1} style={[styles.ContentText, styles.ActivePlayerWinningsBB, customWinningsColorStyle, isSelf && styles.SelfPlayerText, styles.BBStack]}>
                {'BB'}
              </CustomFastText>
            )
            : null
          }
        </CustomFastText>
      </CustomView>
    )
  }

  return (
    <CustomView>
      <CustomFastText style={styles.HeadingText}>{`Active Players (${userTotalCount || 0})`}</CustomFastText>
      <CustomView style={styles.ActivePlayersList}>
        <FlatList
          data={sortedProfitList}
          contentContainerStyle={styles.ListContentContainer}
          ListHeaderComponent={ListHeaderComponent}
          ItemSeparatorComponent={ItemSeparatorComponent}
          renderItem={renderListItem}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => `${item.username}-${index}`}
          ListEmptyComponent={
            <GenericErrorLottie detail={translate('emptyStateMessages.noGameResultsAvailable')} isLottie={false} isImage={false} />
          }
        />
      </CustomView>
    </CustomView>
  )
}

interface GameResultsProps {
  data: StatsDataRef
}

export const PokerModalStatsGameResults = memo((props: GameResultsProps) => {
  const { data } = props
  const store = useStores()
  const username = store.AuthStore.userNickname

  const sortedProfitList = data?.userProfitLossList?.sort((a, b) => {
    const multipleUsernameString = `${username.toLowerCase()}(`
    if (
      String(a.username).toLowerCase() === String(username).toLowerCase() ||
      String(a.username).toLowerCase().indexOf(multipleUsernameString) >= 0
    ) {
      return -1
    } else if (
      String(b.username).toLowerCase() === String(username).toLowerCase() ||
      String(b.username).toLowerCase().indexOf(multipleUsernameString) >= 0
    ) {
      return 1
    }
    return b.profit - a.profit
  })

  return (
    <CustomView style={styles.Container}>
      <ActivePlayers
        username={username}
        sortedProfitList={sortedProfitList}
        userTotalCount={data?.userTotalCount}
        gameBigBlind={data?.gameBigBlind}
        isStackBB={data?.isStackBB}
      />
    </CustomView>
  )
})
