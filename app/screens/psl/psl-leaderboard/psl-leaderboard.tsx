import { CustomImage, CustomPressable, CustomText, CustomView, Icon, ReanimatedFlatList, ScreenHeader } from '@components'
import { LeaderBoardItem, useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { styles } from './psl-leaderboard.styles'
import { LeaderboardHeader } from './leaderboard-header'
import { LeaderboardItem } from './leaderboard-item'
import { PSLFooter } from '../components/psl-footer/psl-footer'
import React, { FC, ReactElement, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PSLLeaderboardInfoSheet } from '../components/psl-leaderboard-info-sheet/psl-leaderboard-info-sheet'
import { colors } from '@theme'
import { ListRenderItem } from 'react-native'
import { debounce } from '@utils'
import { getImage } from '@assets'
import { LeaderBoardLoader } from './leaderboard-loader'
interface EmptyListComponentProps {
  title: string
  subtitle: string
}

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

const EmptyListComponent: FC<EmptyListComponentProps> = React.memo(
  ({ title, subtitle }): React.JSX.Element => (
    <CustomView style={styles.EmptyListWrap}>
      <CustomImage source={getImage('psl_star_badge')} style={styles.EmptyListImage} />
      <CustomText style={styles.EmptyTextTitle}>{title}</CustomText>
      <CustomText style={styles.EmptyTextSubTitle}>{subtitle}</CustomText>
    </CustomView>
  )
)

export const PSLLeaderboard = observer(() => {
  const stores = useStores()
  const [loading, setLoading] = useState(true)
  const {
    leaderboardData,
    qualifierCutoffRank,
    fetchLeaderBoard,
    setLeaderboardCustomSort,
    setLeaderBoardSearchQuery,
    leaderBoardSortingOrder,
    setLeaderBoardSortingOrder
  } = stores.PSLStore

  useEffect(() => {
    setLoading(true)
    const fetchLeaderBoardData = async () => {
      await fetchLeaderBoard()
      setLoading(false)
    }
    fetchLeaderBoardData()
    return (): void => {
      setLeaderBoardSearchQuery('')
    }
  }, [fetchLeaderBoard, setLeaderBoardSearchQuery])

  const renderItem: ListRenderItem<LeaderBoardItem> = ({ item }) => <LeaderboardItem item={item} qualifierCutoffRank={qualifierCutoffRank} />

  const handleSearch = useMemo(() => debounce((query: string) => {
    setLeaderBoardSearchQuery(query)
  }, 300), [setLeaderBoardSearchQuery])

  const sortLeaderBoard = useCallback((resetToDefault?: boolean) => {
    if (resetToDefault) {
      setLeaderboardCustomSort(false)
    } else {
      setLeaderboardCustomSort(true)
      setLeaderBoardSortingOrder(leaderBoardSortingOrder === 'ASC' ? 'DESC' : 'ASC')
    }
  }, [leaderBoardSortingOrder, setLeaderBoardSortingOrder, setLeaderboardCustomSort])

  if (loading) {
    return <LeaderBoardLoader />
  }
  return (
    <>
      <ScreenHeader title={'PSL Leaderboard'} showBackButton titleStyle={styles.HeaderTitle} rightComponent={<LeaderboardHeaderIcon/>}/>
      <LeaderboardHeader onSearch={handleSearch} onSort={sortLeaderBoard} sortOrder={leaderBoardSortingOrder}/>
      <ReanimatedFlatList
        initialNumToRender={50}
        bounces={false}
        keyExtractor={(item) => item.userId.toString()}
        style={styles.Conatiner}
        contentContainerStyle={styles.ContentContainer}
        data={leaderboardData}
        renderItem={renderItem}
        // ListEmptyComponent={<EmptyListComponent title={'Coming Soon'} subtitle={'Come back later for more details!'} />}
      />
      {leaderboardData?.length ? <PSLFooter currentTab={'LEADERBOARD'} /> : null}
    </>
  )
})
