import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomPicker, CustomText, CustomTouchableOpacity, Icon, LoadProgress, ScreenHeader } from '@components'
import { DATE_FORMAT, Device, formatDate } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { UserList } from './components/user-list/user-list'

import { makeStyles } from './leaderboard-info-type2.styles'

const MAX_SCROLL_ITEMS = 20

interface FieldProps {
  label: string
  value: string
}

type InfoTypes = {
  gameType: string
  promotionType: string
  selectedPromotionIndex?: number
  groupId: string
  startingIn: string
  isIntervalActive: boolean
  leaderBoardFinished: boolean
  isAfterStartTime: boolean
  overrideParams?: any
  title?: string
  desc?: string
  leaderboardId?: string
  goBackRoute?: string
}

export interface LeaderboardInfoType2Props {
  route?: {
    params?: InfoTypes
  }
}

export const LeaderboardInfoType2: React.FunctionComponent<InfoTypes> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const {
    gameType,
    promotionType,
    selectedPromotionIndex = 0,
    groupId,
    startingIn,
    isIntervalActive,
    leaderBoardFinished,
    isAfterStartTime,
    overrideParams,
    title,
    desc,
    goBackRoute,
    stakesGroup,
    gameFormat
  } = props || {}
  const { cashLeaderboardData, leaderboardUserList, currentUser, updateDate, updateNote, info, lastFilter, isPodium, howItWorks } =
    store.LeaderboardStore

  const flatListRef = useRef<FlatList>()
  const infoRef = useRef(null)

  const leaderboardTypeDetails = useMemo(
    () => store.LeaderboardStore.getLeaderboardTypeDetails(gameType, selectedPromotionIndex, groupId, leaderBoardFinished) || {},
    [],
  )
  const selectedCashPromotion = cashLeaderboardData.length > 0 ? cashLeaderboardData[selectedPromotionIndex] : {}

  const [floatView, setFloatView] = useState(true)
  const [isLoading, setLoading] = useState(true)

  const isLeaderboardActive = leaderboardTypeDetails.isActive || isIntervalActive

  const refreshUserList = useRef(async (gameType, groupId, filter, overrideParams?) => {
    try {
      await store.LeaderboardStore.fetchLeaderboardUserLists(gameType, selectedPromotionIndex, groupId, filter, overrideParams)
      setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }).current

  const lastUpdate = () => {
    return formatDate(updateDate, DATE_FORMAT.hh_mm_A_PIPE_DD_MM_YYYY_DASH)
  }

  useEffect(() => {
    (async () => {
      const filter: any = store.LeaderboardStore.initialFilter(
        gameType,
        selectedPromotionIndex,
        groupId,
        isAfterStartTime,
        isIntervalActive,
        leaderBoardFinished,
      )
      refreshUserList(gameType, groupId, filter, overrideParams)
    })()
    return () => {
      store.LeaderboardStore.resetLeaderboardUser()
    }
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={title || `${leaderboardTypeDetails?.name}`} containerStyle={styles.HeaderContainer} showBackButton={false} />
      {leaderboardTypeDetails && isLoading ? (
        <LoadProgress />
      ) : (
        <>
          <View style={styles.ListHeaderContainer}>
            <UserList
              floatView={floatView}
              setFloatView={setFloatView}
              gameType={gameType}
              promotionType={promotionType}
              ref={flatListRef}
              isActive={isLeaderboardActive}
              leaderBoardFinished={leaderBoardFinished}
              startingIn={startingIn}
              leaderboardTypeDetails={leaderboardTypeDetails}
              selectedCashPromotion={selectedCashPromotion}
              isIntervalActive={isIntervalActive}
              isAfterStartTime={true}
              goBackRoute={goBackRoute}
              groupId={groupId}
              selectedPromotionIndex={selectedPromotionIndex}
              overrideParams={overrideParams}
              stakesGroup={stakesGroup}
              gameFormat={gameFormat}
            />
          </View>
        </>
      )}
      {/* <FloatingRedirection type={gameType === 'cash' ? 'cash' : 'tournament'} goBackRoute={'Leaderboards'} isBottomTab={true} /> */}
    </View>
  )
})
