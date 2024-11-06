import { getImage } from '@assets'
import { INGEGameConfig } from '@baazi-games/connector-services'

import { CustomFastText, CustomImage } from '@components'
import { GameVariants, LOBBY_ID } from '@constants'
import { PokerTableType } from '@models'
import { convertNumberToCommasKLC } from '@utils'
import React, { forwardRef, JSX, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { TableRankAndPrize, TableRankAndPrizeRef } from '../../components/table-rank-and-prize/table-rank-and-prize'

import { styles } from './block-details-new.style.ts'

const BombPotImage = <CustomImage resizeMode={'contain'} source={getImage('bomb_pot_table_icon')} style={styles.BombPotImage} />

export interface BlockDetailsNewRef {
  setNGEGameConfig: (data: INGEGameConfig) => void
  showLeaderboardData: (params: ObjectType) => void
  resetLeaderboardData: () => void
}

interface BlockDetailsNewProps {
  table: PokerTableType
}

export const BlockDetailsNew = forwardRef((props: BlockDetailsNewProps, ref: Ref<BlockDetailsNewRef>) => {
  const { table } = props

  const rankAndPaidPrizeRef = useRef<TableRankAndPrizeRef>(null)

  const [gameName, setGameName] = useState<string>('')
  const [lobbyId, setLobbyId] = useState<number>(LOBBY_ID.RING_GAME)
  const [miniGameTypeId, setMiniGameTypeId] = useState<number>(1)
  const [smallBlind, setSmallBlind] = useState<number>(1)
  const [bigBlind, setBigBlind] = useState<number>(1)
  const [anteAmount, setAnteAmount] = useState<number>(0)
  const [isRIT, setIsRIT] = useState<boolean>(false)
  // const [isDoubleBoard, setIsDoubleBoard] = useState<boolean>(true)
  const [isBombpot, setIsBombpot] = useState<boolean>(false)
  const [isFixedHandBombpot, setIsFixedHandBombpot] = useState<boolean>(false)
  const [handsInBombpot, setHandsInBombpot] = useState<number>(0)
  const [bombPotFixedCurrentHandCount, setBombPotFixedCurrentHandCount] = useState<number>(0)
  const [bombPotMinAnte, setBombPotMinAnte] = useState<number>(1)
  const [bombPotMaxAnte, setBombPotMaxAnte] = useState<number>(1)

  const GameNameText = useMemo((): JSX.Element | null => {
    if ([LOBBY_ID.TOURNAMENT, LOBBY_ID.FREEROLL].includes(lobbyId) && gameName) {
      return <CustomFastText style={styles.TableName}>{gameName}</CustomFastText>
    }
    return null
  }, [lobbyId, gameName])

  const BombPotComponent = useMemo((): JSX.Element | null => {
    if (isBombpot) {
      const bombPotAnte: string = bombPotMinAnte === bombPotMaxAnte ? `${bombPotMinAnte} BB` : `${bombPotMinAnte}-${bombPotMaxAnte} BB`

      let handsFrequency: string

      if (isFixedHandBombpot) {
        if (handsInBombpot === 1) {
          handsFrequency = 'Every Hand'
        } else {
          if (bombPotFixedCurrentHandCount) {
            handsFrequency = `${bombPotFixedCurrentHandCount}/${handsInBombpot} Hands`
          } else {
            handsFrequency = `Every ${handsInBombpot} Hands`
          }
        }
      } else {
        handsFrequency = 'Random Hands'
      }

      return (
        <View style={styles.BombPotConfigContainer}>
          {BombPotImage}
          <CustomFastText style={styles.BomPotText}>{`${bombPotAnte} - ${handsFrequency}`}</CustomFastText>
        </View>
      )
    }
    return null
  }, [bombPotMinAnte, bombPotMaxAnte, isBombpot, handsInBombpot, isFixedHandBombpot, bombPotFixedCurrentHandCount])

  const GameInfoText = useMemo((): JSX.Element | null => {
    const convertedSmallBlind = convertNumberToCommasKLC(smallBlind, false, false, false, false)
    const convertedBigBlind = convertNumberToCommasKLC(bigBlind, false, false, false, false)
    const convertedAnteAmount = convertNumberToCommasKLC(anteAmount, false, false, false, false)

    let text: string
    if ([LOBBY_ID.TOURNAMENT, LOBBY_ID.FREEROLL].includes(lobbyId)) {
      text = `Blinds: ${convertedSmallBlind}/${convertedBigBlind}${anteAmount > 0 ? ` (${convertedAnteAmount})` : ''}`
    } else {
      text = `${GameVariants[miniGameTypeId]} - ${convertedSmallBlind}/${convertedBigBlind}${isRIT ? ' (RIT)' : ''}`
    }

    return text ? <CustomFastText style={styles.TableName}>{text}</CustomFastText> : null
  }, [smallBlind, bigBlind, anteAmount, lobbyId, miniGameTypeId, isRIT])

  const setNGEGameConfig = (tableConfig: INGEGameConfig): void => {
    if (!tableConfig) {
      return
    }

    if (tableConfig.lobbyId !== undefined) {
      setLobbyId(tableConfig.lobbyId)
    }
    if (tableConfig.miniGameTypeId !== undefined) {
      setMiniGameTypeId(tableConfig.miniGameTypeId)
    }
    if (tableConfig.smallBlind !== undefined) {
      setSmallBlind(tableConfig.smallBlind)
    }
    if (tableConfig.bigBlind !== undefined) {
      setBigBlind(tableConfig.bigBlind)
    }
    if (tableConfig.ante !== undefined) {
      setAnteAmount(tableConfig.ante)
    }
    if (tableConfig.isRit !== undefined) {
      setIsRIT(tableConfig.isRit)
    }

    // if (tableConfig.isDoubleBoard !== undefined) {
    //   setIsDoubleBoard(tableConfig.isDoubleBoard)
    // }
    if (tableConfig.isBombpot !== undefined) {
      setIsBombpot(tableConfig.isBombpot)
    }
    if (tableConfig.isFixedHandBombpot !== undefined) {
      setIsFixedHandBombpot(tableConfig.isFixedHandBombpot)
    }
    if (tableConfig.handsInBombpot !== undefined) {
      setHandsInBombpot(tableConfig.handsInBombpot)
    }
    if (tableConfig.bombPotFixedCurrentHandCount !== undefined) {
      setBombPotFixedCurrentHandCount(tableConfig.bombPotFixedCurrentHandCount)
    }
    if (tableConfig.bombPotMinAnte !== undefined) {
      setBombPotMinAnte(tableConfig.bombPotMinAnte)
    }
    if (tableConfig.bombPotMaxAnte !== undefined) {
      setBombPotMaxAnte(tableConfig.bombPotMaxAnte)
    }

    if (tableConfig.gameName !== undefined) {
      setGameName(tableConfig.gameName)
    }
  }

  useImperativeHandle(ref, () => ({
    setNGEGameConfig,
    showLeaderboardData: (data): void => rankAndPaidPrizeRef.current?.showLeaderboardData(data),
    resetLeaderboardData: (): void => rankAndPaidPrizeRef.current?.resetLeaderboardData()
  }))

  return (
    <>
      {BombPotComponent}
      <View style={styles.Container}>
        <>
          {GameNameText}
          {GameInfoText}
          {lobbyId !== LOBBY_ID.PRIVATE_TABLE ? <TableRankAndPrize ref={rankAndPaidPrizeRef} table={table} /> : null}
        </>
      </View>
    </>
  )
})
