import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'

import { CustomTextInput } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { colors } from '@theme'
import { GameVariants } from '@constants'
import { useStores } from '@models'

import { TableRankAndPaidPlaces } from '../../components/table-rank-paid-places/table-rank-paid-places'

import { BlockDetailsProps, BlockDetailsRef } from './block-details.props'
import { styles } from './block-details.style'
import { Sentry } from '@services'

// Leaderboard cache interval of 10 mins
const CACHE_AGE = 10 * 60 * 1000

export const BlockDetails: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockDetailsProps, ref: Ref<BlockDetailsRef>) => {
    const gameNameRef = useRef(null)
    const gameInfoRef = useRef(null)
    const timerInfo = useRef(null)
    const rankAndPaidPlacesRef = useRef(null)
    const store = useStores()
    const { leaderboardCache } = store.LeaderboardStore

    const details = useRef({
      gameName: '',
      gameSmallBlind: 0,
      gameBigBlind: 0,
      anteAmount: 0,
      gameRitAllowed: false,
      isTourney: false,
      timerTournament: false,
      timerTournamentRemainingMinutes: 0,
      timerTournamentRemainingLevel: 0,
      gameId: 1,
    })

    const setData = useRef((data) => {
      details.current = { ...details.current, ...data }
      const {
        gameName,
        gameSmallBlind,
        gameBigBlind,
        anteAmount,
        gameRitAllowed,
        isTourney,
        gameId,
        timerTournamentRemainingMinutes,
        timerTournamentRemainingLevel,
        timerTournament,
      } = details.current

      const smallBlind = convertNumberToCommasKLC(gameSmallBlind, false, false, false, false)
      const bigBlind = convertNumberToCommasKLC(gameBigBlind, false, false, false, false)

      if (isTourney) {
        gameNameRef.current.setNativeProps({ text: `${gameName}` })
        gameInfoRef.current.setNativeProps({
          display: 'flex',
          text: `Blinds: ${smallBlind}/${bigBlind} ${anteAmount > 0 ? `(${anteAmount})` : ''}`
        })
        if (timerTournament) {
          timerInfo.current.setNativeProps({
            display: 'flex',
            text: `Time Remaining : ${timerTournamentRemainingMinutes} min, ${timerTournamentRemainingLevel === 0 ? 'No Level is Remaining' : `${timerTournamentRemainingLevel} level(s)`}`,
          })
        }
      } else {
        timerInfo.current.setNativeProps({ display: 'none' })
        gameInfoRef.current.setNativeProps({ display: 'none' })
        gameNameRef.current.setNativeProps({ text: `${GameVariants[gameId]} - ${smallBlind}/${bigBlind}${gameRitAllowed ? ' (RIT)' : ''}` })
      }
    }).current

    const handleLeaderboardData = useRef(async (params) => {
      try {
        const { fetchLeaderboard, table, bigBlind, gameType } = params
        const cachedData = leaderboardCache[`${gameType}-${table?.gameId}-${bigBlind}`]
        if (!table.leaderboardData.groupId) {
          return
        }
        // checking if cache is there then there is no need for another api call until CACHE_AGE (cache interval time) is exceeded
        if (cachedData && table.leaderboardData.groupId) {
          if (Date.now() - cachedData.cachedTime < CACHE_AGE) {
            rankAndPaidPlacesRef?.current?.showLeaderboardData()
            return
          }
        }
        if (fetchLeaderboard) {
          // Fetching 'paidPlaces' for only first time as the value of paidPlaces remains same
          if (!table.leaderboardData.paidPlace) {
            const data = await store.LeaderboardStore.fetchTableLeaderBoardData(table, bigBlind, false)
            const { paidPlaces, promotionName, leaderboardId, groupId } = data || {}
            table.setLeaderboardData({ paidPlaces, promotionName, leaderboardId, groupId })
          }
          // Getting current user rank
          const currentUserData = await store.LeaderboardStore.fetchLeaderboardUserLists(
            'leaderboards',
            params.gameType,
            store.LeaderboardStore.initialFilter(params.gameType, true, true),
            [{ key: 'leaderboard_id', value: table.leaderboardData.leaderboardId }],
          )
          table.setLeaderboardData({ userRank: currentUserData?.rank || 0 })
          // Setting leaderboard cache
          leaderboardCache[`${gameType}-${table?.gameId}-${bigBlind}`] = { cachedTime: Date.now() }
          rankAndPaidPlacesRef?.current?.showLeaderboardData()
        }

        else {
          rankAndPaidPlacesRef?.current?.showLeaderboardData()
        }

      } catch (err) {
        Sentry.error(`Fetch table leaderboard data ${err})}`)
      }
    }).current

    useImperativeHandle(ref, () => ({ setData, handleLeaderboardData }))

    return (
      <View style={styles.Container}>
        <CustomTextInput
          ref={gameNameRef}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
        <CustomTextInput
          ref={gameInfoRef}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
        <TableRankAndPaidPlaces ref={rankAndPaidPlacesRef}/>
        <CustomTextInput
          ref={timerInfo}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
      </View>
    )
  }
  ))
