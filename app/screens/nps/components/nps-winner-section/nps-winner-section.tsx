import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { trackEventCleverTap, TRACK_EVENTS, Logger } from '@utils'
import { yesterday } from '@constants'
import { DailyTournamentTile } from '../../../../screens/nps-daily-winners/components'
import React, { useEffect, useState } from 'react'
import { CustomText, CustomView } from '@components'
import { styles } from './nps-winner-section.styles'
import { NPSHeader } from '../nps-header'

interface NpsWinnersProps {
  sectionTitle?: string
  sectionDesc?: string
}

export const NPSWinners: React.FC<NpsWinnersProps> = (props) => {
  const store = useStores()
  const navigation = useNavigation()
  const {sectionTitle, sectionDesc} = props
  const [tournaments, setTournaments] = useState<any[]>([])

  const fetchData = async (date: string): Promise<void> => {
    try {
      const data = await store.NPSStore?.fetchNPSTournamentsWinner(date, 1, 1)
      console.log(data)
      data?.tournaments && setTournaments(data?.tournaments)
    } catch (e) {
      Logger.log('[nps] error in fetch data', JSON.stringify(e))
    }
  }

  useEffect(() => {
    fetchData(yesterday)
  }, [])

  const item = tournaments[0]

  const onFinalTablePress = (): void => {
    navigation.navigate('NPSWinnersFinalTable', {
      tournamentId: item.tournamentId,
      tournamentName: item.tournamentName,
      startDate: yesterday
    })
    trackEventCleverTap(TRACK_EVENTS.NPS_WINNER_FT_CLICKED, store.AuthStore, {
      tournament_id: item.tournamentId,
      tournament_name: item.tournamentName,
      screen: 'nps_daily_winner_screen',
      action: 'final_table'
    })
  }

  const navigationTo = (): void => {
    navigation.navigate('NPSDailyWinners')
  }

  if (!tournaments.length || !store.AppStaticConfigStore?.npsUserConfig?.winnersEnabled){
    return <></>
  }
  return (
    <CustomView style={styles.WinnersContainer }>
      {sectionTitle ?
        <NPSHeader title={sectionTitle} subTitle={sectionDesc} navigateTo={navigationTo} containerStyle={styles.Header}/>
        : null
      }<DailyTournamentTile tournament={item} onFinalTablePress={onFinalTablePress} />
    </CustomView>
  )
}
