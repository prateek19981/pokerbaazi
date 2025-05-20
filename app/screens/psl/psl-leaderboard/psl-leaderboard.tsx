import { CustomPressable, Icon, ReanimatedFlatList, ScreenHeader } from '@components'
import { LeaderBoardItem, SortOrder, useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { styles } from './psl-leaderboard.styles'
import { LeaderboardHeader } from './leaderboard-header'
import { LeaderboardItem } from './leaderboard-item'
import { PSLFooter } from '../components/psl-footer/psl-footer'
import { ReactElement, useCallback, useEffect, useMemo, useRef } from 'react'
import { PSLLeaderboardInfoSheet } from '../components/psl-leaderboard-info-sheet/psl-leaderboard-info-sheet'
import { colors } from '@theme'
import { ListRenderItem } from 'react-native'
import { debounce } from '@utils'

const LeaderboardHeaderIcon = (): ReactElement => {
  const stores = useStores()

  const showPSLLeaderboardInfoSheet = useRef((): void => {
    stores.ToasterStore.showBottomSheetDialog({
      id: 'PSLLeaderboardInfoSheet',
      children: <PSLLeaderboardInfoSheet />,
      handleComponent: null,
      backgroundStyle: { backgroundColor: 'transparent' },
      snapPoints: [560]
    })
  }).current

  return <CustomPressable onPress={showPSLLeaderboardInfoSheet}>
    <Icon name='info-circle' color={colors.palette.white} size={24} />
  </CustomPressable>
}

export const PSLLeaderboard = observer(() => {
  const stores = useStores()
  const {
    leaderboardData,
    qualifierCutoffRank,
    fetchLeaderBoard,
    setLeaderBoardSearchQuery,
    leaderBoardSortingOrder,
    setLeaderBoardSortingOrder
  } = stores.PSLStore

  useEffect(() => {
    fetchLeaderBoard()
  }, [fetchLeaderBoard])

  const renderItem: ListRenderItem<LeaderBoardItem> = ({ item }) => <LeaderboardItem item={item} qualifierCutoffRank={qualifierCutoffRank} />

  const handleSearch = useMemo(() => debounce((query: string) => {
    setLeaderBoardSearchQuery(query)
  }, 300), [setLeaderBoardSearchQuery])

  const sortLeaderBoard = useCallback(() => {
    setLeaderBoardSortingOrder(leaderBoardSortingOrder === 'ASC' ? 'DESC' : 'ASC')
  }, [leaderBoardSortingOrder, setLeaderBoardSortingOrder])
  return (
    <>
      <ScreenHeader title={'PSL Leaderboard'} showBackButton titleStyle={styles.HeaderTitle} rightComponent={<LeaderboardHeaderIcon/>}/>
      <LeaderboardHeader onSearch={handleSearch} onSort={sortLeaderBoard} sortOrder={leaderBoardSortingOrder}/>
      <ReanimatedFlatList
        initialNumToRender={50}
        bounces={false}
        keyExtractor={(item) => item.userId.toString()}
        style={styles.Conatiner}
        data={leaderboardData}
        renderItem={renderItem}
      />
      {leaderboardData?.length ? <PSLFooter currentTab={'LEADERBOARD'} /> : null}
    </>
  )
})
