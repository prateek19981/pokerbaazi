import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomFastText } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { GameVariants } from '@constants'
import { ErrorHandler } from '@services'

import { TableRankAndPaidPlaces } from '../../components/table-rank-paid-places/table-rank-paid-places'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'

import { styles } from './block-details.style'

export interface BlockDetailsRef {
  setData: (data: ObjectType, animate?: boolean) => Promise<void>
  showLeaderboardData: (params: ObjectType) => Promise<void>
}

export interface BlockDetailsProps {
  ref?: Ref<BlockDetailsRef>
  table: PokerTableView | PokerTableViewNew
}

export const BlockDetails: React.FunctionComponent<BlockDetailsProps> = forwardRef((props, ref) => {
  const { table } = props

  const [gameName, setGameName] = useState('')
  const [gameInfo, setGameInfo] = useState('')
  const [timerInfo, setTimerInfo] = useState('')

  const rankAndPaidPlacesRef = useRef(null)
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

  useImperativeHandle(ref, () => ({
    setData: async (data) => {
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
        setGameName(gameName)
        setGameInfo(`Blinds: ${smallBlind}/${bigBlind} ${anteAmount > 0 ? `(${anteAmount})` : ''}`)
        if (timerTournament) {
          setTimerInfo(`Time Remaining : ${timerTournamentRemainingMinutes} min, ${timerTournamentRemainingLevel === 0 ? 'No Level is Remaining' : `${timerTournamentRemainingLevel} level(s)`}`)
        }
      } else {
        const text = `${GameVariants[gameId]} - ${smallBlind}/${bigBlind}${gameRitAllowed ? ' (RIT)' : ''}`
        setGameName(text)
      }
    },

    showLeaderboardData: async (eventData) => {
      try {
        if (!table?.isTourney && Object.keys(eventData).length > 0 && !table?.isPracticeTable) {
          const { userRank, paidPlaces, promotionName } = eventData
          rankAndPaidPlacesRef.current?.showLeaderboardData({ userRank, paidPlaces, promotionName })
        }
      } catch (err) {
        ErrorHandler.log(`Fetch table leaderboard data ${err})}`)
      }
    },
  }))

  return (
    <View style={styles.Container}>
      <>
        {gameName ? <CustomFastText style={styles.TableName}>{gameName}</CustomFastText> : null}
        {gameInfo ? <CustomFastText style={styles.TableName}>{gameInfo}</CustomFastText> : null}
        <TableRankAndPaidPlaces ref={rankAndPaidPlacesRef} table={table} />
        {timerInfo ? <CustomFastText style={styles.TableName}>{timerInfo}</CustomFastText> : null}
      </>
    </View>
  )
})
