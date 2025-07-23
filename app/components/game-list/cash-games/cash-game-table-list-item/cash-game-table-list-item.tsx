import React, { memo } from 'react'
import { convertNumberToCommasKLC, Device } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { getImage, SVGS } from '@assets'

import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { IconHighlightActiveTable } from '../../../icon-highlight-active-table'
import { CashGameTableListSeatsProgress } from '../cash-game-table-list-seat-progress/cash-game-table-list-seat-progress'

import { makeStyles } from './cash-game-table-list-item.styles'

export interface GameTableListItemProps {
  onPress: (item: object) => void
  isOpenTable?: boolean
  isTurbo?: boolean
  maxPlayersCount: number
  averageStackValue: number
  runItTwice?: boolean
  runItTwicePlusOne?: boolean
  isEvChopAllowed?: boolean
  isAnonymous?: boolean
  minBuyIn: number
  currentPlayersCount: number
  roomId?: string
  isBombPot?: boolean
  isFixedBombPot?: boolean
  fixedHandsFrequency?: number
  isBombPotAndDoubleBoard?: boolean
  isDoubleBoard?: boolean
  runItOnce?: boolean
  iRitOptions?: number[]
}

const RIT_OPTIONS = ['run_it_once', 'rit', 'rit_plus_one']

const GameTableListItemComponent: React.FunctionComponent<GameTableListItemProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { isNewEvIRitUiEnabled } = store.AppStaticConfigStore?.newEvIRitConfig || {}
  const { isEvCashoutEnabled } = store.AppStaticConfigStore?.evCashoutConfig || {}
  const { showDebugInfo } = store.DebuggerStore

  const {
    onPress,
    isOpenTable = false,
    isTurbo = false,
    maxPlayersCount = 2,
    averageStackValue = 0,
    runItTwice = false,
    runItTwicePlusOne = false,
    isEvChopAllowed = false,
    isAnonymous = false,
    minBuyIn = 0,
    currentPlayersCount = 0,
    roomId = '',
    isBombPot = false,
    isDoubleBoard = false,
    runItOnce = false,
    isFixedBombPot = false,
    fixedHandsFrequency = 0,
    isBombPotAndDoubleBoard = false,
    iRitOptions = []
  } = props

  const isRitVariant = !(isFixedBombPot && isBombPotAndDoubleBoard && fixedHandsFrequency === 1) && !isDoubleBoard && !runItOnce

  const InteractiveIcon = () => <CustomImage source={getImage(
    isRitVariant
      ? runItTwice
        ? runItTwicePlusOne
          ? 'rit_plus_one'
          : 'rit'
        : 'rit_interactive'
      : 'icon_interactive_rit_disabled'
  )} contentFit={'contain'} style={styles.SpecsIcon} />

  return (
    <CustomShadowedView style={styles.CardContainerWrapper}>
      <CustomTouchableOpacity onPress={onPress}>
        <CustomView style={styles.CardContainer}>
          {roomId && !Device.isRelease && showDebugInfo
            ? (
              <CustomFastText style={styles.TestLabel}>{roomId}</CustomFastText>
            )
            : null}
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection={'right'} />}
          <CustomView style={styles.TableInfoContainer}>
            <CustomView style={styles.TableLeftContainer}>
              <CustomView style={styles.TableValueContainer}>
                <CustomFastText style={styles.TableValue}>{convertNumberToCommasKLC(averageStackValue, true, false, true)}</CustomFastText>
                <CustomFastText style={styles.TableInfo}>Avg Stack</CustomFastText>
              </CustomView>
              <CustomView style={styles.TableLeftSeatsContainer}>
                <CashGameTableListSeatsProgress currentPlayersCount={currentPlayersCount} maxPlayersCount={maxPlayersCount} />
                <CustomView style={styles.TableValueContainer}>
                  <CustomFastText style={styles.TableValue}>{currentPlayersCount}/{maxPlayersCount}</CustomFastText>
                  <CustomFastText style={styles.TableInfo}>Players</CustomFastText>
                </CustomView>
              </CustomView>
            </CustomView>
            <CustomView style={styles.TableRightContainer}>
              <CustomView style={styles.TableBuyInContainer}>
                <CustomView style={styles.BuyInIcon}>
                  <CustomImage source={getImage('icon_cash')} resizeMode='contain' style={styles.CashIcon} />
                </CustomView>
                <CustomView style={styles.TableValueContainer}>
                  <CustomFastText style={styles.TableValue}>{minBuyIn && convertNumberToCommasKLC(minBuyIn, true, false, true)}</CustomFastText>
                  <CustomFastText style={styles.TableInfo}>Min Buy-in</CustomFastText>
                </CustomView>
              </CustomView>
              <Icon size={10} name={'more-arrow'} />
            </CustomView>
          </CustomView>
          <CustomView style={styles.CardDivider} />
          <CustomView style={styles.TableSpecsContainer}>
            <CustomImage source={getImage(isTurbo ? 'icon_turbo' : 'icon_turbo_disabled')} contentFit={'contain'} style={styles.SpecsIcon} />
            <CustomImage source={getImage(isBombPot ? isFixedBombPot ? 'icon_bomb_pot' : 'icon_bomb_pot_random' : 'icon_bomb_pot_disabled')} contentFit={'contain'} style={styles.SpecsIcon} />
            {!isNewEvIRitUiEnabled ? <InteractiveIcon /> : null}
            <CustomImage source={getImage(isAnonymous ? 'icon_anonymous' : 'icon_anonymous_disabled')} contentFit={'contain'} style={styles.SpecsIcon} />
            {isEvCashoutEnabled ? <CustomImage source={getImage(isEvChopAllowed ? 'ev_cashout' : 'ev_cashout_disabled')} contentFit={'contain'} style={styles.EVSpecsIcon} /> : null}
            {isNewEvIRitUiEnabled
              ? isRitVariant && !runItTwice && !runItTwicePlusOne && iRitOptions?.length === 2
                ? iRitOptions.map(ritOption => (
                  <CustomImage
                    key={ritOption}
                    source={getImage(RIT_OPTIONS[ritOption])}
                    contentFit={'contain'}
                    style={styles.SpecsIcon}
                  />
                ))
                : <InteractiveIcon />
              : null}
          </CustomView>
        </CustomView>
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}

export const CashGameTableListItem = memo(GameTableListItemComponent)
