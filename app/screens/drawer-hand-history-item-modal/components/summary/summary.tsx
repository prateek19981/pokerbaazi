import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { convertNumberToCommasKLC, Device } from '@utils'
import { CardView, CustomTouchableOpacity, LoadProgress, OverlapCardHolder } from '@components'

import { makeStyles } from './summary.styles'

import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'

const ITEM_HEIGHT = 115

const HandRecord = props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { playerCards, position, username, userId, winLoss, winType, isMuckEnabled, rit = false, lastItem = false, isSelf = false, showBanner = () => {} } = props
  const store = useStores();
  const { handsHistory:{blinds} } = store.GamingHistoryStore
  const [smallBlind, bigBlind]= (blinds || '').toString().split("/");

  const SVG = winLoss > 0 ? UpArrow : DownArrow

  const navigation = useNavigation()

  const getWinType = () => {
    const isFolded = Array.isArray(playerCards)
      ? playerCards.filter((item) => item === 'folded').length
      : false
    if (winType) {
      return winType && isFolded && isMuckEnabled ? 'Muck' : winType
    } else {
      // For current user
      if (+winLoss < 0 && !isFolded) {
        return 'Fold'
      } else {
        return +winLoss > 0 ? '' : isFolded ? 'Fold' : isMuckEnabled ? 'Muck' : ''
      }
    }
  }

  const handlePlayerInfo = () => {
    if (Device.isFull) {
      navigation.navigate('DrawerMyCareer', {
        userId,
        userName: username,
      })
    } else showBanner(true)
  }

  return (
    <CardView style={[styles.CardContainer, rit && { ...styles.RITCard, ...(lastItem && styles.RITLastCard) }]}>
      <View style={styles.HeaderContainer}>
        <View style={styles.ActionTextContainer}>
          <Text style={styles.ActionText}>{position}</Text>
        </View>
        <CustomTouchableOpacity onPress={isSelf ? null : handlePlayerInfo} activeOpacity={isSelf ? 1 : .6}>
          <Text style={styles.HeaderText}>{username}</Text>
        </CustomTouchableOpacity>
      </View>
      <View style={styles.BodyContainer}>
        <OverlapCardHolder cards={[playerCards]} />
        <View>
          <View style={styles.AmountTextContainer}>
            <Text style={styles.AmountText}>{convertNumberToCommasKLC(winLoss, true)} ({store.PokerTables.getFormattedBalance(winLoss, bigBlind, false, true)})</Text>
            <SVG />
          </View>
          <Text style={styles.PostionText}>{getWinType()}</Text>
        </View>
      </View>
    </CardView>
  )
}

const HandRitRecord = props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    playerCards,
    winLoss,
    winType,
    isMuckEnabled,
    round,
    tableRit,
    onPress,
    openRoundOne,
    openRoundTwo,
    roundOne,
    roundTwo,
    isSelf,
    showBanner
  } = props
  const SVG = winLoss > 0 ? UpArrow : DownArrow
  const animatedValue = useRef(new Animated.Value(0)).current
  const DATA = round === 1 ? roundOne : roundTwo

  const renderItem = useCallback(({ item, index }) => {
    return <HandRecord {...item} rit={true} lastItem={DATA.length - 1 === index} isSelf={isSelf} showBanner={showBanner} />
  }, [])

  const getItemLayout = useCallback(
    (data, index) => {
      return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
    },
    [ITEM_HEIGHT],
  )

  const show = (openRoundOne && round === 1) || (openRoundTwo && round === 2)

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: show ? 1 : 0,
      duration: 250,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start()
  }, [openRoundOne, openRoundTwo])

  const AnimatedArrow = useCallback(
    () => (
      <Animated.View
        style={[
          styles.Arrow,
          {
            transform: [
              {
                rotate: animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0deg', '180deg'],
                }),
              },
            ],
          },
        ]}
      >
        <Icon style={styles.ArrowIcon} name={'table-arrow-down'} size={10} />
      </Animated.View>
    ),
    [animatedValue],
  )
  return (
    <>
      <CardView style={[styles.CardContainer, show && styles.RITMainCard]} isTouchable={tableRit} onPress={onPress}>
        <View style={styles.HeaderContainer}>
          <View style={[styles.ActionTextContainer, styles.RITTextContainer]}>
            <Text style={styles.ActionText}>RIT-ROUND {round}</Text>
          </View>
        </View>
        <View style={styles.BodyContainer}>
          <OverlapCardHolder cards={[playerCards]} />
          <View>
            <View style={styles.AmountTextContainer}>
              <Text style={styles.AmountText}>{convertNumberToCommasKLC(winLoss, true)}</Text>
              <SVG />
              <AnimatedArrow />
            </View>
            <Text style={styles.PostionText}>{isMuckEnabled ? 'Muck' : winType}</Text>
          </View>
        </View>
      </CardView>
      {show && (
        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${index}`}
          getItemLayout={getItemLayout}
        />
      )}
    </>
  )
}

export const Summary = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const { handHistorySummaryList, isHandHistoryDetailLoading, handsHistory, selectedHandIndex } = rootStore.GamingHistoryStore
  const { userNickname } = rootStore.AuthStore
  const tableRit = handsHistory.hands[selectedHandIndex].tableRit
  const userRitData = handHistorySummaryList.filter(({ username }) => username === userNickname)
  const roundOne = handHistorySummaryList.filter(({ round }) => round === 1)
  const roundTwo = handHistorySummaryList.filter(({ round }) => round === 2)
  const [openRoundOne, setRoundOne] = useState(false)
  const [openRoundTwo, setRoundTwo] = useState(false)

  const onPress = selectedRound => {
    if (selectedRound === 1) {
      setRoundOne(prev => !prev)
    } else {
      setRoundTwo(prev => !prev)
    }
  }
  const renderItem = useCallback(
    ({ item }) => {
      const isSelf = userNickname === item.username
      const showBanner = rootStore.AppBannersStore.showBanner

      return tableRit ? (
        <HandRitRecord
          {...item}
          tableRit={tableRit}
          onPress={() => onPress(item.round)}
          openRoundOne={openRoundOne}
          openRoundTwo={openRoundTwo}
          roundOne={roundOne}
          roundTwo={roundTwo}
          isSelf={isSelf}
          showBanner={showBanner}
        />
      ) : (
        <HandRecord
          {...item}
          isSelf={userNickname === item.username}
          showBanner={showBanner}
        />
      )
    },
    [openRoundOne, openRoundTwo],
  )

  const getItemLayout = useCallback(
    (data, index) => {
      return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
    },
    [ITEM_HEIGHT],
  )

  return (
    <View style={styles.FullFlex}>
      {isHandHistoryDetailLoading ? (
        <LoadProgress visible={true} />
      ) : (
        <FlatList
          data={tableRit ? userRitData : handHistorySummaryList}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${index}`}
          getItemLayout={getItemLayout}
        />
      )}
    </View>
  )
})
