import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { useStores } from '@models'
import { addCommasToNumber, convertNumberToCommasKLC, Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { CustomFastText, CustomShadowedView, CustomText, CustomTouchableOpacity, CustomView, Icon, OverlapCardHolder } from '@components'

import { makeStyles } from './summary.styles'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { PokerGameUtils } from '../../../poker-tables/poker-table-main/utils'

const ITEM_HEIGHT = 115

const HandRecord = props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { playerCards, position, username, userId, winLoss, winType, isMuckEnabled, rit = false, lastItem = false, bigBlind, evUsed, splashDropped, megaSplashDropped, splashAmount, splashPotAmount } = props
  const isWinning = winLoss > 0
  const store = useStores()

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
      navigation.navigate('DrawerMyCareer', { userId, userName: username })
    } else store.AppBannersStore.showBanner(true)
  }

  return (
    <CustomShadowedView>
      <View style={[styles.CardContainer, rit && { ...styles.RITCard, ...(lastItem && styles.RITLastCard) }]}>
        <View style={styles.HeaderContainer}>
          <View style={styles.HeaderLeft}>
          <View style={styles.ActionTextContainer}>
              <CustomText style={styles.ActionText}>{position}</CustomText>
            </View>
            <CustomTouchableOpacity disabled={!(userId && username)} onPress={handlePlayerInfo}>
              <CustomText style={styles.HeaderText}>{username}</CustomText>
            </CustomTouchableOpacity>
          </View>
          {evUsed && <View style={styles.EVBadge}>
              <CustomText style={styles.EVUsed}>EV Used</CustomText>
          </View>}
        </View>
        <View style={styles.BodyContainer}>
          <OverlapCardHolder cards={[playerCards]} />
          {splashAmount ? <CustomView style={styles.SplashTextHeaderContainer}>
            <CustomFastText style={styles.SplashTextHeader}>{`${megaSplashDropped ? `Mega ` : ``}Splash`}</CustomFastText>
          </CustomView> : <View style={styles.AmountWinContainer}>
            <View style={styles.AmountTextContainer}>
              <CustomText style={[styles.AmountText, !isWinning && styles.AmountTextLoss]}>
                {convertNumberToCommasKLC(winLoss, true)}
                <CustomText style={[styles.BbInfoText, !isWinning && styles.BbInfoTextLoss]}>
                  {bigBlind ? `(${PokerGameUtils.getFormattedGameBalance(winLoss, bigBlind, true)})` : ''}
                </CustomText>
              </CustomText>
              <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} style={styles.Icon}/>
            </View>
            <CustomText style={styles.PositionText}>{getWinType()}</CustomText>
          </View>}
        </View>
        {splashAmount ? <View style={styles.SplashInfoContainer}>
          <View style={styles.SplashItem}>
            <CustomFastText style={styles.SplashAmount}>{addCommasToNumber(splashAmount)}</CustomFastText>
            <CustomFastText style={styles.SplashText}>{`${megaSplashDropped ? `Mega ` : ``}Splash`}</CustomFastText>
          </View>
          <View style={styles.Operator}>
            <CustomFastText style={styles.OperatorText}>+</CustomFastText>
          </View>
          <View style={styles.SplashItem}>
            <CustomFastText style={styles.PotAmount}>{addCommasToNumber(splashPotAmount)}</CustomFastText>
            <CustomFastText style={styles.PotText}>Pot</CustomFastText>
          </View>
          <View style={styles.Operator}>
            <CustomFastText style={styles.OperatorText}>=</CustomFastText>
          </View>
          <View style={styles.SplashItem}>
            <CustomFastText style={[styles.WinAmount, winLoss < 0 && styles.RedText]}>{`${winLoss > 0 ? '+' : ''}`}{convertNumberToCommasKLC(winLoss, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(winLoss, bigBlind, true)})</CustomFastText>
            {winType ?
              <CustomFastText style={[styles.WinHandStrength, winLoss < 0 && styles.LoseTypeText]}>{getWinType()}</CustomFastText>
            : null}
          </View>
        </View> : null}
      </View>
    </CustomShadowedView>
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
    bigBlind
  } = props

  const animatedValue = useRef(new Animated.Value(0)).current
  const isWinning = winLoss > 0
  const DATA = round === 1 ? roundOne : roundTwo

  const renderItem = useRef(({ item, index }) => <HandRecord {...item} rit={true} lastItem={DATA.length - 1 === index} bigBlind={bigBlind} />).current

  const getItemLayout = useRef((data, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })).current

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
    <CustomShadowedView>
      <CustomTouchableOpacity style={[styles.CardContainer, show && styles.RITMainCard]} disabled={!tableRit} onPress={onPress}>
        <View style={styles.HeaderContainer}>
          <View style={[styles.ActionTextContainer, styles.RITTextContainer]}>
            <CustomText style={styles.ActionText}>RIT-ROUND {round}</CustomText>
          </View>
        </View>
        <View style={styles.BodyContainer}>
          <OverlapCardHolder cards={[playerCards]} />
          <View>
            <View style={styles.AmountTextContainer}>
              <CustomText style={[styles.AmountText, !isWinning && styles.AmountTextLoss]}>
                {convertNumberToCommasKLC(winLoss, true)}
                <CustomText style={styles.BbInfoText}>
                  {bigBlind ? `(${PokerGameUtils.getFormattedGameBalance(winLoss, bigBlind, true)})` : ''}
                </CustomText>
              </CustomText>
              <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} style={styles.Icon}/>
              <AnimatedArrow />
            </View>
            <CustomText style={styles.PositionText}>{isMuckEnabled ? 'Muck' : winType}</CustomText>
          </View>
        </View>
      </CustomTouchableOpacity>
      {show && (
        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${index}`}
          getItemLayout={getItemLayout}
        />
      )}
    </CustomShadowedView>
  )
}

interface SummaryProps {
  sessionData: any
  handData: any
  miniGamesTypeId: any
  tableId: any
}

export const Summary = observer((props: SummaryProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { userNickname } = store.AuthStore

  const { sessionData, handData, miniGamesTypeId, tableId } = props
  const { bigBlind, handId } = handData
  const summaryData = store.GamingHistoryStore.handsData[handId]?.summaryList || []
  const { tableRit } = sessionData

  const [openRoundOne, setRoundOne] = useState(false)
  const [openRoundTwo, setRoundTwo] = useState(false)

  const userRitData = summaryData.filter(({ username }) => username === userNickname)
  const roundOne = summaryData.filter(({ round }) => round === 1)
  const roundTwo = summaryData.filter(({ round }) => round === 2)

  useFocusEffect(useCallback(() => {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_SESSION_TABS_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: sessionData.gameName || 'tournament',
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: handData.handId,
      tab: 'Summary'
    })
  }, []))

  const onPress = selectedRound => {
    if (selectedRound === 1) {
      setRoundOne(prev => !prev)
    } else {
      setRoundTwo(prev => !prev)
    }
  }

  const renderItem = useCallback(
    ({ item }) => {
      return tableRit ? (
        <HandRitRecord
          {...item}
          tableRit={tableRit}
          onPress={() => onPress(item.round)}
          openRoundOne={openRoundOne}
          openRoundTwo={openRoundTwo}
          roundOne={roundOne}
          roundTwo={roundTwo}
          bigBlind={bigBlind}
        />
      ) : (
        <HandRecord {...item} bigBlind={bigBlind}/>
      )
    },
    [openRoundOne, openRoundTwo],
  )

  const getItemLayout = useRef((data, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })).current

  return (
    <View style={styles.FullFlex}>
      <FlatList
        data={tableRit ? userRitData : summaryData}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
