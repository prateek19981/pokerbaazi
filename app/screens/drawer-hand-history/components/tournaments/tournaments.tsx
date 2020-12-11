import React, { FunctionComponent, useCallback, useEffect } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { styles } from './tournaments.styles'
import { CardView, LoadProgress, useToaster } from '@components'
import { colors, Icon } from '@theme'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { GAME_TYPES } from '../../constants'
import { convertNumberToCommasKLC } from '@utils'
import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'
import { observer } from 'mobx-react-lite'

const Cash = require('../../assets/cash/cash.png')
const ScreenID = 'HandHistory.Tournament'

interface TournamentHandHistoryProps {}

const arrow = <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

export const TournamentHandHistory = observer((props: TournamentHandHistoryProps) => {
  const isFocused = useIsFocused()
  const rootStore = useStores()

  const {
    setGameType,
    getTableHistory,
    tournamentGameTableHistoryList,
    setSelectedInternalRef,
    isTableHistoryLoading
  } = rootStore.GamingHistoryStore

  useToaster(ScreenID, rootStore.GamingHistoryStore)
  useEffect(() => { getTableHistory(ScreenID, GAME_TYPES.TOURNAMENT) }, [])

  useEffect(() => {
    if (isFocused) {
      setGameType(GAME_TYPES.TOURNAMENT)
    }
  }, [isFocused])

  const renderItem = useCallback(({ item, index }) => {
    return <TournamentListItem {...item} setSelectedInternalRef={setSelectedInternalRef}/>
  }, [])

  return (
    <View style={styles.FullFlex}>
      {isTableHistoryLoading ? (
        <LoadProgress visible={true}/>
      ) : (
        <FlatList
          data={tournamentGameTableHistoryList}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${index}`}
        />
      )}
    </View>
  )
})

const TournamentListItem = (props) => {
  const navigation = useNavigation()
  const { rank, buyIn, internalRef, minigamesTypeId, startGameTime, tournamentName, winnings, setSelectedInternalRef } = props
  const SVG = winnings > 0 ? UpArrow : DownArrow

  const onPress = () => {
    setSelectedInternalRef(internalRef)
    navigation.navigate('DrawerHandHistorySession')
  }

  return (
    <CardView style={styles.ItemConatiner} isTouchable={true} onPress={onPress}>
      <View style={styles.ItemHeader}>
        <Text style={styles.HeaderLeftText}>{tournamentName}</Text>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <Text style={styles.HeaderRightText}>{startGameTime}</Text>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <Image source={Cash}/>
            <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</Text>
          </View>
          <Text style={styles.CardInfoDescText}>Total Buy-in</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winnings, true)}</Text>
            <SVG/>
          </View>
          <Text style={styles.CardInfoDescText}>Winnings</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{rank}</Text>
          <Text style={styles.CardInfoDescText}>Rank</Text>
        </View>
        {arrow}
      </View>
    </CardView>
  )
}
