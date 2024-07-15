import React, { memo } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchableOpacity } from '../../custom-native-components'
import { Icon } from '../../icon'

import { makeStyles } from './open-face-table-list-item.styles'
import { getImage } from '@assets'
import { OFCActiveTableBadge } from '../open-face-item/open-face-item'

interface IOpenFaceTableListItemProps {
  onPress: (item: any) => void
  isOpenTable?: boolean
  tableItem: OpenFaceItemType
}

const OpenFaceTableListItemComponent: React.FunctionComponent<IOpenFaceTableListItemProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { showDebugInfo } = store.DebuggerStore

  const { onPress, isOpenTable = false, tableItem } = props

  const {
    playersCount = 0,
    maxPlayers = 2,
    minBuyIn = 0,
    ofcId,
    tournamentName,
  } = tableItem

  return (
    <CustomShadowedView style={styles.CardContainerWrapper}>
      <CustomTouchableOpacity onPress={onPress}>
        <View style={styles.CardContainer}>
          {!Device.isRelease && showDebugInfo ? (
            <CustomFastText style={styles.TestLabel}>{tournamentName} | {ofcId}</CustomFastText>
          ) : null}
          {isOpenTable && <OFCActiveTableBadge containerStyle={styles.PlayingIconWrapper} />}
          <View style={[styles.TableDetailsContainer, styles.TableDetailsPineappleContainer]}>
            <CustomImage source={getImage('ofc_pineapple_logo')} style={styles.PineappleImage}/>
          </View>
          <View style={[styles.TableDetailsContainer, styles.TableDetailsHeadsUpContainer]}>
            <CustomImage source={images.image_sng_heads_up_icon} style={[styles.HeadsUpImage, maxPlayers !== 2 && styles.HeadsUpImageDisabled]} />
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.MinBuyinContainer}>
              <CustomImage source={images.image_games_tournament_entry} style={styles.ContentIconRowImage}/>
              <CustomFastText style={styles.TableDetails}>{minBuyIn && convertNumberToCommasKLC(minBuyIn, true, false, true)}</CustomFastText>
            </View>
            <CustomFastText style={styles.TableDetailsValues}>Buy-in</CustomFastText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.MinBuyinContainer}>
              <CustomImage source={images.image_games_tournament_players} style={styles.ContentIconRowImage}/>
              <CustomFastText style={styles.TableDetails}>{playersCount}/{maxPlayers}</CustomFastText>
            </View>
            <CustomFastText style={styles.TableDetailsValues}>Players</CustomFastText>
          </View>
          <View style={styles.BottomTableDetailsContainer}>
            <Icon name={'more-arrow'} size={10} color={isDark ? colors.palette.white : colors.palette.black00}/>
          </View>
        </View>
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}

export const OpenFaceTableListItem = memo(OpenFaceTableListItemComponent)
