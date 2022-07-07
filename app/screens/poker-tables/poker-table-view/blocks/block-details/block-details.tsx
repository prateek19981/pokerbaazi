import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { TextInput, View } from 'react-native'
import { convertNumberToCommasKLC } from '@utils'
import { colors } from '@theme'
import { BlockDetailsProps, BlockDetailsRef } from './block-details.props'
import { styles } from './block-details.style'
import { GameVariants } from '@constants'
import { TableRankAndPaidPlaces } from '../../components/table-rank-paid-places/table-rank-paid-places'

export const BlockDetails: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockDetailsProps, ref: Ref<BlockDetailsRef>) => {
    const gameNameRef = useRef<TextInput>(null)
    const gameInfoRef = useRef<TextInput>(null)
    const timerInfo = useRef<TextInput>(null)
    const rankRef = useRef<TextInput>(null)
    const rankTextRef = useRef<TextInput>(null)
    const rankValueRef = useRef<TextInput>(null)
    const paidPlacesRef = useRef<TextInput>(null)
    const promotionTypeRef = useRef<TextInput>(null)
    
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

    const setLeaderboardData = useRef((leaderboardData) => {
      const { userRank, paidPlaces, promotionType } = leaderboardData
      if(userRank) {
        rankTextRef.current.setNativeProps({ text: `Rank` })
        rankValueRef.current.setNativeProps({ text: `${userRank}` })
        promotionTypeRef.current.setNativeProps({ text: `${promotionType || ''}` })
      }
      else{
        rankRef.current.setNativeProps({ display: 'none' })
      }
      if(paidPlaces){
        paidPlacesRef.current.setNativeProps({ text: `| ${paidPlaces} Paid` })
      }
      else{
        paidPlacesRef.current.setNativeProps({ display: 'none' })
      }
    }).current

    useImperativeHandle(ref, () => ({ setData, setLeaderboardData }))

    const tableRankPaidPlacesProps = {
      rankRef, promotionTypeRef, rankTextRef, rankValueRef, paidPlacesRef
    }

    return (
      <View style={styles.Container}>
        <TextInput
          ref={gameNameRef}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
        <TextInput
          ref={gameInfoRef}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
        <TableRankAndPaidPlaces {...tableRankPaidPlacesProps} />
        <TextInput
          ref={timerInfo}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
      </View>
    )
  }
  ))
