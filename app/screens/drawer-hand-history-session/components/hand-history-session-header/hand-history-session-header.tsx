import React, { FC } from 'react'
import { useStores } from '@models'
import { styles } from './hand-history-session-header.styles'
import { CashGameItem, TournamentListItem } from '../../../drawer-hand-history/components'
import { API_GAME_TYPES } from '@constants'

interface SessionHeaderProps {
  internalRef: string
  gameType: string
  totalNoOfHands: number
  totalNoOfEntries: number
}

export const SessionHeader: FC<SessionHeaderProps> = ({ internalRef, gameType, totalNoOfHands, totalNoOfEntries }) => {
  const store = useStores()
  const { sessionData } = store.GamingHistoryStore
  const sessionItems = sessionData[internalRef]
  const isHeader = true
  if (gameType === API_GAME_TYPES.CASH) {
    return (
      <CashGameItem {...sessionItems} startGameTime={sessionItems?.startDateTime} customStyles={styles.CustomStyles} mainInfoStyles={styles.MainInfoStyles} totalNoOfHands={totalNoOfHands} />
    )
  } else if (gameType === API_GAME_TYPES.TOURNAMENT) {
    return (
      <TournamentListItem {...sessionItems} totalNoOfEntries={totalNoOfEntries} startGameTime={sessionItems?.startDateTime} customStyles={styles.CustomStyles} mainInfoStyles={styles.MainInfoStyles} isHeader = {isHeader} />
    )
  }
  return null
}
