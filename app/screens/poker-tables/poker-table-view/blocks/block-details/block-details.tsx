import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomFastText } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { GameVariants, LOBBY_ID } from '@constants'
import { PokerTableType } from '@models'

import { TableRankAndPrize, TableRankAndPrizeRef } from '../../components/table-rank-and-prize/table-rank-and-prize'

import { styles } from './block-details.style'
import { IBombPot, InitialBombPotData } from '../../../poker-modals'

export interface BlockDetailsRef {
  setBombPotData: (data: IBombPot) => void
  setData: (data: ObjectType, animate?: boolean) => void
  showLeaderboardData: (params: ObjectType) => void
  resetLeaderboardData: () => void
}

export interface BlockDetailsProps {
  table: PokerTableType
}

export const BlockDetails = forwardRef((props: BlockDetailsProps, ref: Ref<BlockDetailsRef>) => {
  const { table } = props

  const [gameName, setGameName] = useState('')
  const [gameInfo, setGameInfo] = useState('')
  const [timerInfo, setTimerInfo] = useState('')
  const [bombPotData, setBombPotData] = useState<IBombPot>(InitialBombPotData)

  const rankAndPaidPrizeRef = useRef<TableRankAndPrizeRef>(null)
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
    gameId: 1
  })

  useImperativeHandle(ref, () => ({
    setData: (data) => {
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
        timerTournament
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

    showLeaderboardData: (data) => rankAndPaidPrizeRef.current?.showLeaderboardData(data),
    resetLeaderboardData: () => rankAndPaidPrizeRef.current?.resetLeaderboardData(),

    setBombPotData

  }))

  return (
    <View style={styles.Container}>
      <>
        {bombPotData.currentHandNumber ? <CustomFastText style={styles.BombPotText}>{`Bomb Hand: ${bombPotData.currentHandNumber} of ${bombPotData.totalHandCount}`}</CustomFastText> : null}
        {gameName ? <CustomFastText style={styles.TableName}>{gameName}</CustomFastText> : null}
        {gameInfo ? <CustomFastText style={styles.TableName}>{gameInfo}</CustomFastText> : null}
        {table?.lobbyId !== LOBBY_ID.PRIVATE_TABLE ? <TableRankAndPrize ref={rankAndPaidPrizeRef} table={table} /> : null}
        {timerInfo ? <CustomFastText style={styles.TableName}>{timerInfo}</CustomFastText> : null}
      </>
    </View>
  )
})
