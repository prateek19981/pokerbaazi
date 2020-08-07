import * as React from 'react'
import { useEffect, useState } from "react";
import { FlatList, Text, View } from 'react-native'

import { lobbyTournamentsListStyles as styles } from './lobby-tournaments-list.styles'
import LateReg from './assets/late-reg-available-icon.svg'
import Starting from './assets/starting-next-hours-icon.svg'
import StartingLater from './assets/starting-later-icon.svg'
import StartedFinished from './assets/started-finished-icon.svg'

import { LobbyTournamentsListItem, LobbyTournamentBanner } from ".."

import data from './assets/data.json'
import { observer } from "mobx-react-lite";

export interface LobbyTournamentsListProps {
  tourneyList: object[]
}

export const LobbyTournamentsList: React.FunctionComponent<LobbyTournamentsListProps> = (props) => {
  const [refresh, setRefresh] = useState(false)
  const { tourneyList = []} = props
  // @ts-ignore
  const _renderListItem = ({ item }) => {
    if (item.id === 'banners') {
      return null
    } else if (item.header) {
      return (
        <View style={styles.Content}>
          {item.headerIcon === 'LateReg' && <LateReg style={styles.ContentIcon}/>}
          {item.headerIcon === 'Registering' && <Starting style={styles.ContentIcon}/>}
          {item.headerIcon === 'Announced' && <StartingLater style={styles.ContentIcon}/>}
          {item.headerIcon === 'Finished' && <StartedFinished style={styles.ContentIcon}/>}
          <Text style={styles.ContentValue}>{item.header}</Text>
        </View>
      )
    } else if (!item.header) {
      return (
        <LobbyTournamentsListItem
          gameCardTitle={item.name}
          gameCardIcon={item.gameType}
          featured={item.featured}
          totalValue={item.playerCount}
          totalPlayersCount={item.winAmount}
          minBuyInValue={item.buyIn}
          currentDate={item.currentDate}
          preset={item.gameType}
          onViewTapped={() => {
            return true
          }}
          showTicket={true}
        />
      )
    }
  }
  const _renderEmptyListComponent = () => {
    return (
      <View style={styles.EmptyListComponent}>
        <Text>No tables match your filter criteria.</Text>
      </View>
    )
  }

  useEffect(() => {
    console.log('tourneyList length', tourneyList.length)
  } , [])

  return (
    <View style={styles.Wrapper}>
      <FlatList
        contentContainerStyle={styles.ContentContainerStyle}
        data={tourneyList}
        bounces={true}
        overScrollMode={'always'}
        renderItem={_renderListItem}
        keyExtractor={(item) => item.id}
        refreshing={refresh}
        onRefresh={() => {
          setRefresh(true)
          setTimeout(() => {
            setRefresh(false)
          }, 1000)
        }}
        ListEmptyComponent={_renderEmptyListComponent}
        ListHeaderComponent={<LobbyTournamentBanner />}
      />
    </View>
  )
}
