import React, { JSX, memo } from 'react'
import { styles } from './poker-modal-stats-game-results.styles'
import { CustomFastText, CustomView, GenericErrorLottie, CustomText } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'
import { FlatList } from '@utils'
import { translate } from '@translate'
import { PokerGameUtils } from '../../../../../poker-tables/poker-table-main/utils'
import { StatsDataRef } from '../../poker-modal-stats.props'

interface UserProfitLossListInterface {
  username: string
  profit: number
  buyIn: number
  playerCount: number
  chipsOffloaded: number
  splashSharedAmount: number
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
    <CustomFastText numberOfLines={1} style={[styles.HeaderText, styles.ActivePlayerName]}>
      Player
    </CustomFastText>
    <CustomFastText numberOfLines={1} style={[styles.HeaderText, styles.ActivePlayerBuyInAmt]}>
      Buy-In
    </CustomFastText>
    <CustomFastText numberOfLines={1} style={[styles.HeaderText, styles.ActivePlayerWinningsBB]}>
      Winnings
    </CustomFastText>
  </CustomView>
)

const ItemSeparatorComponent = (): JSX.Element => (
  <CustomView style={styles.ListSeparator} />
)

const ActivePlayers = (props: ActivePlayersProps): JSX.Element => {
  const { username, sortedProfitList, userTotalCount, gameBigBlind, isStackBB } = props

  const renderListItem = ({ item }: { item: UserProfitLossListInterface }): JSX.Element => {
    const multipleUsernameString = `${username.toLowerCase()}(`
    const isSelf =
      String(item.username).toLowerCase() === String(username).toLowerCase() ||
      String(item.username).toLowerCase().indexOf(multipleUsernameString) >= 0

    const customWinningsColorStyle = {
      color: item?.profit > 0 ? colors.palette.green2CB : item?.profit < 0 ? colors.palette.red4C : colors.palette.white
    }

    return (
      <CustomView style={styles.ActivePlayersListAndOffloadContainer}>
        <CustomView style={styles.ActivePlayersListItemContainer}>
          <CustomFastText numberOfLines={1} style={[styles.ContentText, styles.ActivePlayerName, isSelf && styles.SelfPlayerText]}>
            {item?.username}
          </CustomFastText>
          <CustomFastText numberOfLines={1} style={[styles.ContentText, styles.ActivePlayerBuyInAmt, isSelf && styles.SelfPlayerText]}>
            {String(PokerGameUtils.getFormattedGameBalance(item.buyIn, gameBigBlind, isStackBB)).split('BB')[0]}
            {isStackBB
              ? (
                <CustomFastText numberOfLines={1} style={[styles.ContentText, styles.ActivePlayerBuyInAmt, isSelf && styles.SelfPlayerText]}>
                  {'BB'}
                </CustomFastText>
              )
              : null}
          </CustomFastText>
          <CustomFastText
            numberOfLines={1}
            style={[styles.ContentText, styles.ActivePlayerWinningsBB, customWinningsColorStyle, isSelf && styles.SelfPlayerText]}
          >
            {item?.profit > 0 ? '+' : ''}
            {String(PokerGameUtils.getFormattedGameBalance(item.profit, gameBigBlind, isStackBB)).split('BB')[0]}
            {isStackBB
              ? (
                <CustomFastText
                  numberOfLines={1}
                  style={[styles.ContentText, styles.ActivePlayerWinningsBB, customWinningsColorStyle, isSelf && styles.SelfPlayerText]}
                >
                  {'BB'}
                </CustomFastText>
              )
              : null}
          </CustomFastText>
        </CustomView>
        {(item?.splashSharedAmount || item?.chipsOffloaded)
          ? (
            <CustomText style={[styles.OffloadedText, isSelf && styles.SelfPlayerText]}>
              (
              {item?.chipsOffloaded ?
                `${PokerGameUtils.getFormattedGameBalance(item?.chipsOffloaded, gameBigBlind, isStackBB)} Offloaded`
                : null}
              {item?.chipsOffloaded && item?.splashSharedAmount ? ' + ' : null}
              {item?.splashSharedAmount ?
                `${PokerGameUtils.getFormattedGameBalance(item?.splashSharedAmount, gameBigBlind, isStackBB)} Splash`
                : null}
              )
            </CustomText>
          )
          : null }
      </CustomView>
    )
  }

  return (
    <CustomView>
      <CustomFastText style={styles.HeadingText}>{`Active Players (${userTotalCount || 0})`}</CustomFastText>
      <CustomView style={styles.ActivePlayersList}>
        <ListHeaderComponent />
        <FlatList
          data={sortedProfitList}
          contentContainerStyle={styles.ListContentContainer}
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
