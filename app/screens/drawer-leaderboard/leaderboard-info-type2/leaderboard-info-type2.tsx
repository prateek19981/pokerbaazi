import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomView, ScreenHeader } from '@components'
import { DATE_FORMAT, getFormattedDateInUTC } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { UserList } from './components/user-list/user-list'

import { makeStyles } from './leaderboard-info-type2.styles'

export interface LeaderboardInfoType2Props {
  gameType: string
  selectedPromotionIndex?: number
  groupId: string
  overrideParams?: any
  title?: string
  desc?: string
  leaderboardId?: string
  goBackRoute?: string
  startDate: any
  closeModal: () => void
}

export const LeaderboardInfoType2: React.FunctionComponent<LeaderboardInfoType2Props> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const {
    gameType,
    groupId,
    title,
    startDate,
    overrideParams,
    closeModal
  } = props || {}

  const leaderboardTypeDetails = useRef(null)

  const [isLoading, setLoading] = useState(true)

  const isLeaderboardActive = leaderboardTypeDetails.current?.isActive

  const refreshUserList = useRef(async (gameType, groupId, filter) => {
    try {
      setLoading(true)
      leaderboardTypeDetails.current = await store.LeaderboardStore.fetchTableLeaderBoardUsers(gameType, filter, groupId)
      setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }).current

  const getFilter = () => {
    const date = getFormattedDateInUTC(startDate, `${DATE_FORMAT.YYYY_MM_DD}`, false)
    const time = getFormattedDateInUTC(startDate, DATE_FORMAT.HH_mm_ss, false)
    return { date, time }
  }

  useEffect(() => {
    (async () => {
      const filter = getFilter()
      refreshUserList(gameType, groupId, filter)
    })()
    return () => {
      // store.LeaderboardStore.resetLeaderboardUser()
    }
  }, [])

  return (
    <View style={styles.Container}>
      {!leaderboardTypeDetails.current && isLoading ? (
        <CustomView style={styles.LoaderContainer}>
          <ActivityIndicator
            animating={true}
            hidesWhenStopped={true}
            color={colors.palette.white}
            size="large"
          />
        </CustomView>
      ) : (
        <>
          <ScreenHeader title={title || `${leaderboardTypeDetails.current?.leaderboardName}`} containerStyle={styles.HeaderContainer} showBackButton={false} />
          <View style={styles.ListHeaderContainer}>
            <UserList
              gameType={gameType}
              promotionType={leaderboardTypeDetails.current?.promotionType}
              isActive={isLeaderboardActive}
              leaderboardTypeDetails={leaderboardTypeDetails.current}
              selectedCashPromotion={leaderboardTypeDetails.current}
              stakesGroup={leaderboardTypeDetails.current?.stakesGroup}
              gameFormat={leaderboardTypeDetails.current?.gameFormat}
              groupId={groupId}
              overrideParams={overrideParams}
              closeModal={closeModal}
            />
          </View>
        </>
      )}
    </View>
  )
})
