import React, { memo } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import { useTheme } from '@theme'

import { CustomImage, CustomShadowedView, CustomText, CustomTouchableOpacity } from '../../../custom-native-components'
import { IconHighlightActiveTable } from '../../../icon-highlight-active-table'
import { Icon } from '../../../icon'

import EntryIcon from '../../../common-assets/tournament-entry-icon.svg'

import { GameTableListItemProps } from './cash-game-table-list-item.props'
import { makeStyles } from './cash-game-table-list-item.styles'
import { useStores } from '@models'

const GameTag = (props:any) => {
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

  return showCustomTag ? (
    <View style={styles.TurboContainer}>
      <CustomImage resizeMode={'contain'} source={images[imageTag]} width={77} height={22}/>
    </View>
  ) : null
}

const GameTagBg = (props:any) => {
  const { styles, isTurbo = false } = props

  return isTurbo
    ? <CustomImage resizeMode={'contain'} style={styles.TurboBackgroundImg} source={images['image_turbo_tag_bg']} />
    : null
}

const GameTableListItemComponent: React.FunctionComponent<GameTableListItemProps> = (props) => {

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
    tableId = 0
  } = props

  return (
    <CustomShadowedView>
      <CustomTouchableOpacity onPress={onPress} style={styles.CardContainerWrapper}>
        <View style={styles.CardContainer}>
          {tableId && !Device.isRelease && showDebugInfo ? (
            <CustomText style={styles.TestLabel}>{tableId}</CustomText>
          ) : null}
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection={'right'} />}
          <GameTag styles={styles} isDark={isDark} isTurbo={isTurbo} maxPlayersCount={maxPlayersCount} />
          <View style={styles.TableDetailsContainer}>
            <CustomText style={styles.TableDetails}>{convertNumberToCommasKLC(averageStackValue, true, false, true)}</CustomText>
            <CustomText style={styles.TableDetailsValues}>Avg Stack</CustomText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {runItTwice && (<CustomImage source={images['rit_icon']} height={13} width={32}/>)}
            </View>
            <CustomText style={styles.TableDetailsValuesRit}>{runItTwice ? 'Run it Twice' : '' }</CustomText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {isAnonymous && (<CustomImage source={images['anonymous_available_icon']} style={styles.AnonymousIcon} />)}
            </View>
            <CustomText style={styles.TableDetailsValuesMiddle}>{isAnonymous ? 'Anonymous' : ''}</CustomText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.MinBuyinContainer}>
              <EntryIcon width={16} height={16} style={styles.ContentIconSvgRow}/>
              <CustomText style={styles.TableDetails}>{minBuyIn && convertNumberToCommasKLC(minBuyIn, true, false, true)}</CustomText>
            </View>
            <CustomText style={styles.TableDetailsValues}>Min Buy-in</CustomText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <CustomText style={styles.TableDetails}>
              {currentPlayersCount}/{maxPlayersCount}
            </CustomText>
            <CustomText style={styles.TableDetailsValues}>Players</CustomText>
          </View>
          <View style={styles.BottomTableDetailsContainer}>
            <Icon name={'more-arrow'} size={10} color={isDark ? colors.palette.white : colors.palette.black00}/>
          </View>
          <GameTagBg styles={styles} isTurbo={isTurbo} />
        </View>
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}

export const CashGameTableListItem = memo(GameTableListItemComponent)
