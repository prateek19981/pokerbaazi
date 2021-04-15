import React, { FunctionComponent, useCallback, useEffect } from 'react'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { convertNumberToCommasKLC, images } from '@utils'
import { CardView, IconCard, ScreenHeader, OverlapCardHolder, useToaster, LoadProgress } from '@components'
import { styles } from './drawer-hand-history-session.styles'
import { colors, Icon } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { types } from 'mobx-state-tree'
import UpArrow from './assets/up-arrow.svg'
import DownArrow from './assets/down-arrow.svg'
import { observer } from 'mobx-react-lite'
import moment from 'moment'
import { GAME_TYPES } from '../drawer-hand-history/constants'
import { CustomImage } from '../../components/custom-image/custom-image'
import { translate } from '../../i18n'
import Presets from '../home-cash-games/components/game-list-item/game-list-item.presets'

const Cash = images['image_cash']
const Coin = images['image_coin']
const ITEM_HEIGHT = 127

const ScreenID = 'HandHistory.HandHistorySession'

interface DrawerHandHistorySessionProps {}

const arrow = <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

const formatDate = (date) => {
  return moment(date).format("DD MMMM YYYY, h:mm A")
}

const OFFSET_KEY = 'session'

export const DrawerHandHistorySession = observer((props: DrawerHandHistorySessionProps) => {
  const rootStore = useStores()
  const {
    getHandHistory,
    handsHistory,
    setSelectedHandIndex,
    isHandHistoryLoading,
    gameType: game,
    increaseOffset,
    resetOffset,
    isHandSessionHistoryAppending
  } = rootStore.GamingHistoryStore
  const {
    blinds,
    buyIn,
    gameType,
    minigamesTypeId,
    startDateTime,
    tournamentName,
    winLoss,
    hands,
    rank,
    totalRecords
  } = handsHistory

  useToaster(ScreenID, rootStore.GamingHistoryStore)
  useEffect(() => {
    getHandHistory(ScreenID)
    return () => { resetOffset(OFFSET_KEY) }
  }, [])

  const isTournament = game === 'tournament'

  const renderItem = useCallback(({ item, index }) => {
    return <HandItem {...item} index={index} setSelectedHandIndex={setSelectedHandIndex}/>
  }, [])

  const SVG = +winLoss > 0 ? UpArrow : DownArrow
  const stakes = convertNumberToCommasKLC(blinds.toString().split("/")[0], true) + "/" + convertNumberToCommasKLC(blinds.toString().split("/")[1], true)

  const onEndReached = () => {
    if (totalRecords > hands.length) {
      increaseOffset(OFFSET_KEY)
      getHandHistory(ScreenID)
    }
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand History Session'}/>
      {isHandHistoryLoading ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
          <View style={styles.HeaderContainer}>
            <View style={styles.ItemHeader}>
              {isTournament ? (
                <Text style={styles.TounamentNameText}>{tournamentName}</Text>
              ) : (
                <Text style={[styles.HeaderLeftText, Presets[minigamesTypeId]]}>{translate(`gameVariants.variant-${minigamesTypeId}`).toUpperCase()}</Text>
              )}
              <Text style={styles.HeaderRightText}>{formatDate(startDateTime)}</Text>
            </View>
            {isTournament ? (
              <View style={styles.ItemBody}>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <CustomImage style={styles.Cash} source={Cash}/>
                    <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</Text>
                  </View>
                  <Text style={styles.CardInfoDescText}>Total Buy-in</Text>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={[styles.RowCenter, styles.RightAlign]}>
                    <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
                    <SVG/>
                  </View>
                  <Text style={styles.CardInfoDescText}>Winnings</Text>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{rank}</Text>
                  </View>
                  <Text style={styles.CardInfoDescText}>Rank</Text>
                </View>
              </View>
            ) : (
              <View style={styles.ItemBody}>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <CustomImage style={styles.Coin} source={Coin}/>
                    <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{stakes}</Text>
                  </View>
                  <Text style={styles.CardInfoDescText}>Blinds</Text>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <CustomImage style={styles.Cash} source={Cash}/>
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
            )}
          </View>
          <FlatList
            contentContainerStyle={styles.FlatListConatiner}
            data={hands}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${index}`}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.2}
            getItemLayout={getItemLayout}
            ListFooterComponent={
              isHandSessionHistoryAppending
                ? (
                  <ActivityIndicator
                    style={styles.ActivityIndicator}
                    hidesWhenStopped={true}
                    color={colors.palette.blue04}
                    size="large"
                  />)
                : null
            }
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
  const isOverlappedCard = tableRitCards && tableRitCards.length > 0

  const onPress = () => {
    setSelectedHandIndex(index)
    navigation.navigate('DrawerHandHistoryItemModal')
  }

  return (
    <CardView style={styles.ItemConatiner} isTouchable={true} onPress={onPress}>
      <View style={styles.ItemHeader}>
        <Text style={styles.ItemLeftText}>Hand ID: <Text style={styles.HandIdText}>{handId}</Text></Text>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.black00} />
          <Text style={styles.ItemRightText}>{formatDate(startDateTime)}</Text>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.TextInfoWrapper}>
          <OverlapCardHolder cards={[playerCards]} style={isOverlappedCard ? { marginBottom: 12, marginTop: 12 } : {}}/>
          <Text style={styles.CardInfoDescText}>My Cards</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <OverlapCardHolder cards={[tableCards, tableRitCards]}/>
          <Text style={styles.CardInfoDescText}>Board Cards</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={[styles.RowCenter, styles.RightAlign, { height: 37 + (isOverlappedCard ? 24 : 0) }]}>
            <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
            <SVG/>
          </View>
          <Text style={styles.CardInfoDescText}>Profit/Loss</Text>
        </View>
      </View>
    </CardView>
  )
}
