import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, Icon, IconCard } from '@components'
import { images } from '@utils'
import { colors } from '@theme'
import { GAME_ID, GameVariants } from '@constants'

import { TabsProps } from './tabs.props'
import { styles } from './tabs.styles'

export const Tabs: React.FunctionComponent<TabsProps> = forwardRef((props, ref) => {
  const {
    onTabPress,
    onJoinSimilarPress,
    openTables = [],
    activeIndex,
  } = props

  const [cards, setCards] = useState([])
  const [pots, setPots] = useState([])
  const [turnTimers, setTurnTimers] = useState([])
  const [isJoinSimilarActive, setJoinSimilarActive] = useState(false)

  // useEffect(() => { console.log('cards') }, [cards])
  // useEffect(() => { console.log('pots') }, [pots])
  // useEffect(() => { console.log('turnTimers') }, [turnTimers])
  // useEffect(() => { console.log('isJoinSimilarActive') }, [isJoinSimilarActive])

  const insertTab = useCallback((duration) => {
  }, [])

  const removeTab = useCallback((duration) => {
  }, [])

  const toggleTurnTimer = useCallback((index: number, toValue: number, duration) => {
    if (toValue === 0) {
      if (turnTimers[index] !== '') {
        turnTimers[index] = ''
        setTurnTimers([...turnTimers])
      }
    }
  }, [turnTimers])

  const setTabTimer = useCallback((index: number, time: number|string) => {
    if (turnTimers[index] !== String(time)) {
      turnTimers[index] = String(time)
      setTurnTimers([...turnTimers])
    }
  }, [turnTimers])

  const hideCards = useCallback((index: number, duration) => {
    if (cards[index]) {
      cards[index] = []
      setCards([...cards])
    }
  }, [cards])

  const showCards = useCallback((index: number, newCards: string[], duration) => {
    if (cards[index] !== newCards) {
      cards[index] = newCards
      setCards([...cards])
    }
  }, [cards])

  const setGameId = useCallback((index: number, gameId: number, isZoom = false) => {
  }, [])

  const updateTotalPotAmount = useCallback((index, amount, hidePot) => {
    const isHide = hidePot || (amount === '0' || amount === '0BB')
    const newAmount = isHide ? '' : amount
    if (pots[index] !== newAmount) {
      pots[index] = newAmount
      setPots([...pots])
    }
  }, [pots])

  const toggleJoinSimilarHighlight = useRef((toValue: number, duration) => {
    setJoinSimilarActive(!!toValue)
  }).current

  useImperativeHandle(ref, () => ({
    insertTab,
    removeTab,
    toggleJoinSimilarHighlight,
    toggleTurnTimer,
    showCards,
    hideCards,
    setGameId,
    setTabTimer,
    updateTotalPotAmount,
    getCurrentTabsCount: () => openTables.length
  }))

  return (
    <View style={styles.TableTabs}>
      {openTables.map((table, index: number) => {
        return (
          <CustomTouchableOpacity onPress={() => onTabPress?.(index)} key={table.id}>
            <CustomImageBackground
              style={styles.PokerTableTabsButtonImage}
              source={activeIndex === index ? images.image_table_switch_active : images.image_table_switch_normal}
              resizeMode={'contain'}
            >
              {!cards[index]?.length ? (
                <CustomText style={styles.PokerTableTabsButtonTitle}>{GameVariants[table.gameId]?.toUpperCase()}</CustomText>
              ) : (
                <View style={styles.TabCardsContainer} pointerEvents={'none'}>
                  {cards[index].map((item, cardIndex) => (
                    <IconCard
                      key={item + cardIndex}
                      card={item}
                      deck={'tab'}
                      style={
                        table.gameId === GAME_ID.HOLD_EM
                          ? styles.TabCard
                          : table.gameId === GAME_ID.PLO_6
                            ? styles.TabCardPLO6
                            : styles.TabCardPLO
                      }
                    />
                  ))}
                </View>
              )}

              {turnTimers[index] ? (
                <View style={styles.UserTurnNotification}>
                  <CustomText style={styles.Exclamation}>{turnTimers[index]}</CustomText>
                </View>
              ) : null}
              {pots[index] ? (
                <View style={styles.ChipContainer}>
                  <CustomText style={styles.ChipAmount}>{pots[index]}</CustomText>
                  <CustomImage source={images.image_chip_default} style={styles.Chip} />
                </View>
              ) : null}
            </CustomImageBackground>
          </CustomTouchableOpacity>
        )
      })}
      {openTables.length <= 2 ? (
        <CustomTouchableOpacity onPress={onJoinSimilarPress}>
          <CustomImageBackground
            style={styles.PokerTableTabsButtonImage}
            source={images.image_table_switch_normal}
            resizeMode={'contain'}
          >
            {isJoinSimilarActive ? (
              <ActivityIndicator size={'small'} />
            ) : (
              <>
                <Icon style={styles.PokerTableTabsButtonJoinIcon} name={'addition'} color={colors.palette.whiteFF} />
                <CustomText style={styles.PokerTableTabsButtonJoinTitle}>Join Similar</CustomText>
              </>
            )}
          </CustomImageBackground>
        </CustomTouchableOpacity>
      ) : null}
    </View>
  )
})
