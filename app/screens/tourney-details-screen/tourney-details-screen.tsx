import * as React from 'react'
import { FunctionComponent, useState } from 'react'
import { Button } from 'react-native-elements'
import { useNavigation } from '@react-navigation/native'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../models'

export interface TourneyDetailsProps {}

export const TourneyDetailsScreen: FunctionComponent<TourneyDetailsProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  // const { isLoading, stakeDetails } = store.TourneyStore.TourneyDetails
  // getTourneyDetails(roomId, tournamentId, serverId, gameType, lobbyId)
  return (
    <View>
      <Button
        type="clear"
        title={'Balance'}
        onPress={() => navigation.navigate('TourneyDetailsModal', {
          buyIn: 5.5,
          balance: 4.5
        })}
      />
      <Button
        type="clear"
        title={'Blind Structure'}
        onPress={() => navigation.navigate('BlindStructureModal', {
          data: [
            { id: 1, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
            { id: 2, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
            { id: 3, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
            { id: 4, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
            { id: 5, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
            { id: 6, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
            { id: 7, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
            { id: 8, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
            { id: 9, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
            { id: 10, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
          ]
        })}
      />
    </View>
  )
})
