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

export const BlockDetails: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockDetailsProps, ref: Ref<BlockDetailsRef>) => {
    const gameNameRef = useRef(null)
    const gameInfoRef = useRef(null)
    const timerInfo = useRef(null)
    const rankAndPaidPlacesRef = useRef(null)
    const store = useStores()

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
      const { fetchLeaderboard, table, bigBlind } = params
      if (fetchLeaderboard) {
        const data = await store.LeaderboardStore.fetchTableLeaderBoardData(table, bigBlind, false)
        const { paidPlaces, userRank, promotionName } = data || {}
        if (userRank) {
          params = {
            ...params,
            paidPlaces,
            userRank,
            promotionName,
          }
        }
      }
      rankAndPaidPlacesRef?.current?.setLeaderboardData(params)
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
