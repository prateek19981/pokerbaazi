import React, { FunctionComponent, useCallback, useEffect } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { convertNumberToCommasKLC } from '@utils'
import { CardView, IconCard, ScreenHeader, OverlapCardHolder, useToaster, LoadProgress } from '@components'
import { styles } from './drawer-hand-history-session.styles'
import { colors, Icon } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { types } from 'mobx-state-tree'
import UpArrow from './assets/up-arrow.svg'
import DownArrow from './assets/down-arrow.svg'
import { observer } from 'mobx-react-lite'

const Cash = require('./assets/cash/cash.png')
const Coin = require('./assets/coin/coin.png')

const ScreenID = 'HandHistory.HandHistorySession'

interface DrawerHandHistorySessionProps {}

const arrow = <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

export const DrawerHandHistorySession = observer((props: DrawerHandHistorySessionProps) => {
  const rootStore = useStores()
  const { getHandHistory, handsHistory, setSelectedHandIndex, isHandHistoryLoading } = rootStore.GamingHistoryStore
  const {
    blinds,
    buyIn,
    gameType,
    minigamesTypeId,
    startDateTime,
    tournamentName,
    winLoss,
    hands
  } = handsHistory

  useToaster(ScreenID, rootStore.GamingHistoryStore)
  useEffect(() => { getHandHistory(ScreenID) }, [])

  const renderItem = useCallback(({ item, index }) => {
    return <HandItem {...item} index={index} setSelectedHandIndex={setSelectedHandIndex}/>
  }, [])

  const SVG = winLoss > 0 ? UpArrow : DownArrow

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand History Session'}/>
      {isHandHistoryLoading ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
          <View style={styles.HeaderContainer}>
            <View style={styles.ItemHeader}>
              <Text style={styles.HeaderLeftText}>{gameType.toUpperCase()}</Text>
              <Text style={styles.HeaderRightText}>{startDateTime}</Text>
            </View>
            <View style={styles.ItemBody}>
              <View style={styles.TextInfoWrapper}>
                <View style={styles.RowCenter}>
                  <Image source={Coin}/>
                  <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{blinds}</Text>
                </View>
                <Text style={styles.CardInfoDescText}>Blinds</Text>
              </View>
              <View style={styles.TextInfoWrapper}>
                <View style={styles.RowCenter}>
                  <Image source={Cash}/>
                  <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</Text>
                </View>
                <Text style={styles.CardInfoDescText}>Total Buy-in</Text>
              </View>
              <View style={styles.TextInfoWrapper}>
                <View style={[styles.RowCenter, styles.RightAlign]}>
                  <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
                  <SVG/>
                </View>
                <Text style={styles.CardInfoDescText}>Profit/Loss</Text>
              </View>
            </View>
          </View>
          <FlatList
            data={hands}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${index}`}
          />
        </>
      )}
    </View>
  )
})

const HandItem = (props) => {
  const navigation = useNavigation()
  const {
    handId,
    startDateTime,
    playerCards,
    tableCards,
    tableRitCards,
    winLoss,
    tableRit,
    setSelectedHandIndex,
    index
  } = props
  const SVG = winLoss > 0 ? UpArrow : DownArrow

  const onPress = () => {
    setSelectedHandIndex(index)
    navigation.navigate('DrawerHandHistoryItemModal')
  }

  return (
    <CardView style={styles.ItemConatiner} isTouchable={true} onPress={onPress}>
      <View style={styles.ItemHeader}>
        <Text style={styles.ItemLeftText}>Hand ID: <Text style={styles.HandIdText}>{handId}</Text></Text>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <Text style={styles.ItemRightText}>{startDateTime}</Text>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.TextInfoWrapper}>
          <OverlapCardHolder cards={[playerCards]}/>
          <Text style={styles.CardInfoDescText}>My Cards</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <OverlapCardHolder cards={[tableCards, tableRitCards]}/>
          <Text style={styles.CardInfoDescText}>Board Cards</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={[styles.RowCenter, styles.RightAlign]}>
            <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
            <SVG/>
          </View>
          <Text style={styles.CardInfoDescText}>Profit/Loss</Text>
        </View>
      </View>
    </CardView>
  )
}
