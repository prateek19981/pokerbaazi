import React from 'react'
import { TourneyListItem } from '@components'
import { useNavigation } from '@react-navigation/native'

interface RegisteredTournamentItemProps {
  tourney: TourneyType
}

export const RegisteredTournamentItem: React.FC<RegisteredTournamentItemProps> = ({ tourney }) => {
  const navigation = useNavigation()

  const handleTournamentPress = (tournament: TourneyType): void => {
    navigation.navigate('HomeTourneyDetails', {
      tourney: tournament
    })
  }

  return (
    <TourneyListItem
      tourney={tourney}
      onPress={handleTournamentPress}
      isNewListing={true}
    />
  )
}
