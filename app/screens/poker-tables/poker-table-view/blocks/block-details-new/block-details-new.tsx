import React, { forwardRef, JSX, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { IDynamicLobbyData, INGEGameConfig, IUserDynamicLobbyData } from '@baazi-games/connector-services'

import { CustomFastText, CustomImage } from '@components'
import { GameVariants, LOBBY_ID, RIT_TYPES } from '@constants'
import { convertNumberToCommasKLC } from '@utils'
import { PokerTableType, useStores } from '@models'
import { getImage } from '@assets'

import { TableRankAndPrize, TableRankAndPrizeRef } from '../../components/table-rank-and-prize/table-rank-and-prize'
import {
  TableTournamentDynamicInfo,
  TableTournamentDynamicInfoRef
} from '../../components/table-tournament-dynamic-info/table-tournament-dynamic-info'

import { styles } from './block-details-new.style'

const BombPotImage = <CustomImage resizeMode={'contain'} source={getImage('bomb_pot_table_icon')} style={styles.BombPotImage} />

export interface BlockDetailsNewRef {
  setNGEGameConfig: (data: INGEGameConfig) => void
  showLeaderboardData: (params: ObjectType) => void
  resetLeaderboardData: () => void
  setTournamentUserDynamicData: (params: IUserDynamicLobbyData) => void
  setTournamentDynamicData: (params: IDynamicLobbyData) => void
  showPlayersLeft: (value: number) => void
  hidePlayersLeft: () => void
}

interface BlockDetailsNewProps {
  table: PokerTableType
}

export const BlockDetailsNew = forwardRef((props: BlockDetailsNewProps, ref: Ref<BlockDetailsNewRef>) => {
  const { table } = props

  const store = useStores()
  const isNewEvIRitUiEnabled = store.AppStaticConfigStore?.newEvIRitConfig?.isNewEvIRitUiEnabled ?? false

  const rankAndPaidPrizeRef = useRef<TableRankAndPrizeRef>(null)
  const dynamicInfoTournamentRef = useRef<TableTournamentDynamicInfoRef>(null)

  const [lobbyId, setLobbyId] = useState<number>(LOBBY_ID.RING_GAME)
  const [miniGameTypeId, setMiniGameTypeId] = useState<number>(1)
  const [smallBlind, setSmallBlind] = useState<number>(1)
  const [bigBlind, setBigBlind] = useState<number>(1)
  const [anteAmount, setAnteAmount] = useState<number>(0)
  const [level, setLevel] = useState<number>(1)
  const [isRIT, setIsRIT] = useState<boolean>(false)
  const [isRIT2, setIsRIT2] = useState<boolean>(false)
  const [iRitOptions, setIRitOptions] = useState<string[]>([])
  // const [isDoubleBoard, setIsDoubleBoard] = useState<boolean>(true)
  const [isBombpot, setIsBombpot] = useState<boolean>(false)
  const [isFixedHandBombpot, setIsFixedHandBombpot] = useState<boolean>(false)
  const [handsInBombpot, setHandsInBombpot] = useState<number>(0)
  const [bombPotFixedCurrentHandCount, setBombPotFixedCurrentHandCount] = useState<number>(0)
  const [bombPotMinAnte, setBombPotMinAnte] = useState<number>(1)
  const [bombPotMaxAnte, setBombPotMaxAnte] = useState<number>(1)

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
    if (table.newGameEngine && table.isTourney) {
      return null
    }
    const convertedSmallBlind = convertNumberToCommasKLC(smallBlind, false, false, false, false)
    const convertedBigBlind = convertNumberToCommasKLC(bigBlind, false, false, false, false)
    const convertedAnteAmount = convertNumberToCommasKLC(anteAmount, false, false, false, false)

    let text: string
    if ([LOBBY_ID.TOURNAMENT, LOBBY_ID.FREEROLL].includes(lobbyId)) {
      text = `Level ${level}: ${convertedSmallBlind}/${convertedBigBlind}${anteAmount > 0 ? ` (${convertedAnteAmount})` : ''}`
    } else {
      if (isNewEvIRitUiEnabled) {
        text = `${GameVariants[miniGameTypeId]} - ${convertedSmallBlind}/${convertedBigBlind}${isRIT2 ? ' - RIT⁺¹' : isRIT ? ' - RIT'
          : iRitOptions.length === 2 && !iRitOptions.includes('0') ? ` - ${iRitOptions.map(option => RIT_TYPES[option]).join('/')}` : ''}`
      } else {
        text = `${GameVariants[miniGameTypeId]} - ${convertedSmallBlind}/${convertedBigBlind}${isRIT2 ? ' (RIT⁺¹)' : isRIT ? ' (RIT)' : ''}`
      }
    }

    return text ? <CustomFastText style={styles.TableName}>{text}</CustomFastText> : null
  }, [smallBlind, bigBlind, anteAmount, level, lobbyId, miniGameTypeId, isRIT, isRIT2, iRitOptions, isNewEvIRitUiEnabled])

  const setNGEGameConfig = (tableConfig: INGEGameConfig): void => {
    if (!tableConfig) {
      return
    }

    const updaterMap = {
      lobbyId: setLobbyId,
      miniGameTypeId: setMiniGameTypeId,
      smallBlind: setSmallBlind,
      bigBlind: setBigBlind,
      ante: setAnteAmount,
      level: setLevel,
      isRit: setIsRIT,
      isRit2: setIsRIT2,
      iRitOptions: setIRitOptions,
      // isDoubleBoard: setIsDoubleBoard,
      isBombpot: setIsBombpot,
      isFixedHandBombpot: setIsFixedHandBombpot,
      handsInBombpot: setHandsInBombpot,
      bombPotFixedCurrentHandCount: setBombPotFixedCurrentHandCount,
      bombPotMinAnte: setBombPotMinAnte,
      bombPotMaxAnte: setBombPotMaxAnte
    }

    Object.keys(tableConfig).forEach((key) => updaterMap[key]?.(tableConfig[key]))

  }

  useImperativeHandle(ref, () => ({
    setNGEGameConfig,
    showLeaderboardData: (data): void => rankAndPaidPrizeRef.current?.showLeaderboardData(data),
    resetLeaderboardData: (): void => rankAndPaidPrizeRef.current?.resetLeaderboardData(),
    setTournamentUserDynamicData: (data: IUserDynamicLobbyData): void => dynamicInfoTournamentRef.current?.setTournamentUserDynamicData(data),
    setTournamentDynamicData: (data: IDynamicLobbyData): void => dynamicInfoTournamentRef.current?.setTournamentDynamicData(data),
    showPlayersLeft: (value: number): void => dynamicInfoTournamentRef.current?.showPlayersLeft(value),
    hidePlayersLeft: (): void => dynamicInfoTournamentRef.current?.hidePlayersLeft()
  }))

  return (
    <>
      {BombPotComponent}
      <View style={styles.Container}>
        <>
          {GameInfoText}
          {(table.newGameEngine && table.isTourney) ? <TableTournamentDynamicInfo ref={dynamicInfoTournamentRef} table={table} /> : null}
          {(lobbyId !== LOBBY_ID.PRIVATE_TABLE && table.newGameEngine && !table.isTourney) ? <TableRankAndPrize ref={rankAndPaidPrizeRef} table={table} /> : null}
        </>
      </View>
    </>
  )
})
