import React, { memo } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { getImage, SVGS } from '@assets'

import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchableOpacity } from '../../../custom-native-components'
import { IconHighlightActiveTable } from '../../../icon-highlight-active-table'

import { makeStyles } from './cash-game-table-list-item-old.styles'

export interface GameTableListItemPropsOld {
  onPress: (item: object) => void
  isOpenTable?: boolean
  isTurbo?: boolean
  maxPlayersCount: number
  averageStackValue: number
  runItTwice?: boolean
  isAnonymous?: boolean
  minBuyIn: number
  currentPlayersCount: number
  tableId?: number
  isBombPot?: boolean
  isFixedBombPot?: boolean
}

const GameTag = (props: any) => {
  const { styles, isDark, isTurbo = false, maxPlayersCount = 2 } = props

  let showCustomTag = false
  let imageTag = ''
  if (isTurbo) {
    showCustomTag = true
    imageTag = isDark ? 'image_turbo_tag_dark' : 'image_turbo_tag_light'
  } else if (maxPlayersCount === 2) {
    showCustomTag = true
    imageTag = isDark ? 'image_heads_up_tag_dark' : 'image_heads_up_tag_light'
  }

  return showCustomTag
    ? (
      <View style={styles.TurboContainer}>
        <CustomImage contentFit={'contain'} source={images[imageTag]} width={77} height={22}/>
      </View>
    )
    : null
}

const GameTableListItemComponent: React.FunctionComponent<GameTableListItemPropsOld> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { showDebugInfo } = store.DebuggerStore

  const {
    onPress,
    isOpenTable = false,
    isTurbo = false,
    maxPlayersCount = 2,
    averageStackValue = 0,
    runItTwice = false,
    isAnonymous = false,
    minBuyIn = 0,
    currentPlayersCount = 0,
    tableId = 0,
    isBombPot = false,
    isFixedBombPot = false
  } = props

  return (
    <CustomShadowedView style={styles.CardContainerWrapper}>
      <CustomTouchableOpacity onPress={onPress}>
        <View style={styles.CardContainer}>
          {tableId && !Device.isRelease && showDebugInfo
            ? (
              <CustomFastText style={styles.TestLabel}>{tableId}</CustomFastText>
            )
            : null}
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection={'right'} />}
          <GameTag styles={styles} isDark={isDark} isTurbo={isTurbo} maxPlayersCount={maxPlayersCount} />
          <View style={styles.TableDetailsContainer}>
            <CustomFastText style={styles.TableDetails}>{convertNumberToCommasKLC(averageStackValue, true, false, true)}</CustomFastText>
            <CustomFastText style={styles.TableDetailsValues}>Avg Stack</CustomFastText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {runItTwice && (<CustomImage source={getImage('rit_icon')} height={13} width={32}/>)}
            </View>
            <CustomFastText style={styles.TableDetailsValuesRit}>{runItTwice ? 'Run it Twice' : '' }</CustomFastText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {isAnonymous && (<CustomImage source={images.anonymous_available_icon} style={styles.AnonymousIcon} />)}
            </View>
            <CustomFastText style={styles.TableDetailsValuesMiddle}>{isAnonymous ? 'Anonymous' : ''}</CustomFastText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.MinBuyinContainer}>
              <SVGS.Money width={16} height={16} style={styles.ContentIconSvgRow}/>
              <CustomFastText style={styles.TableDetails}>{minBuyIn && convertNumberToCommasKLC(minBuyIn, true, false, true)}</CustomFastText>
            </View>
            <CustomFastText style={styles.TableDetailsValues}>Min Buy-in</CustomFastText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <CustomFastText style={styles.TableDetails}>
              {currentPlayersCount}/{maxPlayersCount}
            </CustomFastText>
            <CustomFastText style={styles.TableDetailsValues}>Players</CustomFastText>
          </View>
          <View style={styles.BottomTableDetailsContainer}>
            {isBombPot
              ? <CustomImage resizeMode={'contain'} style={styles.BombPotIcon} source={getImage(isFixedBombPot ? 'bomb_pot_fixed' : 'bomb_pot_random')} />
              : isTurbo
                ? <CustomImage contentFit={'contain'} style={styles.TurboBackgroundImg} source={images.image_turbo_tag_bg} />
                : null
            }
          </View>

        </View>
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}

export const CashGameTableListItemOld = memo(GameTableListItemComponent)
