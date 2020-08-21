import * as React from 'react'
import { useRef, useState } from 'react'
import {
  ActivityIndicator,
  Animated,
  FlatList,
  InteractionManager,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { useNavigation } from '@react-navigation/native'

import { CardView, InternetError } from '../../components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

import { styles } from './main-cash-games-item-modal.styles'
import { CashGamesModalProps } from './main-cash-games-item-modal.props'
import Presets from './main-cash-games-item-modal.presets'
import { getGameVariant } from '../../utils/game'

import CrossIcon from './assets/cross-icon.svg'
import BlindsIcon from './assets/blinds-icon.svg'
import PlayerLogo from './assets/player-logo-icon.svg'
import StakesIcon from './assets/stakes-icon.svg'
import Anonymous from './assets/anonymous-available-icon.svg'
import Features from './assets/features-icon.svg'
import Rit from './assets/rit-icon.svg'

import { colors } from '@theme'

const arrFilters = [{
  title: 'Heads Up',
  key: 'headsUp',
}, {
  title: 'Run it twice',
  key: 'runItTwice'
}, {
  title: 'Hide full tables',
  key: 'hideFullTables'
}]

export const MainCashGamesItemModal: React.FunctionComponent<CashGamesModalProps> = observer(
  props => {
    const { item, gameType = 1 } = props.route.params
    const store = useStores()
    const navigation = useNavigation()

    const itemTables = store.CashGameStore.tables.filteredList
    const filters = store.CashGameStore.tables.filterDetails
    const loading = store.CashGameStore.tables.isLoading
    const getCashGameTableList = store.CashGameStore.tables.getCashGameTableList

    const badgeColors = item && item.gameId && Presets[item.gameId]
    const scrollViewRef = React.useRef(null)

    const buttons = useRef(arrFilters.map(({ key }) => (
      new Animated.Value(filters[key] ? 1 : 0)
    ))).current

    const [internetConnectionStatus, setInternetConnectionStatus] = useState(true)

    const handleOnScroll = event => {}

    const ANIMATION_DURATION = 250

    React.useEffect(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        getCashGameTableList(
          item.gameId,
          gameType,
          item.coinType,
          item.bigBlind
        )
      })
      return () => task.cancel()
    }, [])

    const getTableContentIcon = (icon) => {
      if (icon === 'anonymous') {
        return (<Anonymous height={17} width={16}/>)
      }
      return (<Features/>)
    }

    const _renderListItem = ({ item }) => {
      const averageStackValue = item.averageStack
      const currentPlayersCount = item.currentPlayersCount
      const maxPlayersCount = item.maxPlayersCount
      const isRIT = item.runItTwice
      const isAnonymous = item.isAnonymous
      const iconTitle = isAnonymous ? 'Anonymous' : 'feature'
      const icon = isAnonymous ? 'anonymous' : 'feature'

      return (
        <CardView
          isTouchable={true}
          onPress={async () => {
            navigation.goBack()
            setTimeout(() => {
              navigation.navigate('TableNavigator', {
                roomId: item.roomId,
                serverId: item.serverId,
                tournamentId: item.tournamentId,
                gameType: item.gameType,
              })
            }, 0)
          }}
          style={styles.CardContainerWrapper}
        >
          <View style={styles.CardContainer}>
            <View style={styles.TableDetailsContainer}>
              <Text style={styles.TableDetails}>{averageStackValue}</Text>
              <Text style={styles.TableDetailsValues}>Avg Stack</Text>
            </View>
            {isRIT && (
              <View style={styles.TableDetailsContainer}>
                <View style={styles.TableContentIcon}>
                  <Rit/>
                </View>
                <Text style={styles.TableDetailsValuesRit}>Run it Twice</Text>
              </View>
            )}
            <View style={styles.TableDetailsContainer}>
              <View style={styles.TableContentIcon}>
                {getTableContentIcon(icon)}
              </View>
              <Text style={styles.TableDetailsValuesMiddle}>{iconTitle}</Text>
            </View>
            <View style={styles.TableDetailsContainer}>
              <Text style={styles.TableDetails}>
                {item && currentPlayersCount}/{item && maxPlayersCount}
              </Text>
              <Text style={styles.TableDetailsValues}>Players</Text>
            </View>
            <View style={styles.BottomTableDetailsContainer}>
              <View
                style={styles.Arrow}
                onStartShouldSetResponder={() => true}
              />
            </View>
          </View>
        </CardView>
      )
    }

    const renderFlatListContent = () => {
      if (!loading) {
        return (
          <>
            <Svg style={styles.Gradient} pointerEvents="none">
              <Defs>
                <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#ffffff" stopOpacity="1"/>
                  <Stop offset="1" stopColor="#ffffff" stopOpacity="0"/>
                </LinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)"/>
            </Svg>
            <View>
              <FlatList
                ref={scrollViewRef}
                onScroll={handleOnScroll}
                data={itemTables}
                bounces={true}
                scrollEnabled={!loading}
                overScrollMode={'always'}
                renderItem={_renderListItem}
                ListHeaderComponent={() => (
                  <View
                    style={styles.FlatListContainer}
                  />
                )}
                ListHeaderComponentStyle={{}}
                keyExtractor={item => item.id.toString()}
                extraData={item}
              />
            </View>
          </>
        )
      }
      return (<ActivityIndicator size="large" animating={true} color={colors.palette.black30}/>)
    }

    const renderContent = (isInternetConnection) => {
      if (!isInternetConnection) {
        return (<InternetError connectionStatus={true}/>)
      }
      return (
        <>
          <View style={styles.FilterButtonContainer}>
            {arrFilters.map(({ title, key }, index) => {
              const animatedValue = buttons[index]

              const titleColor = animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [styles.ButtonTitle.color, styles.ButtonTitleChecked.color],
              })

              const borderColor = animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [
                  styles.ButtonBorder.borderColor,
                  styles.ButtonBorderChecked.borderColor,
                ],
              })

              const iconWidth = animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 16],
              })

              const iconOpacity = animatedValue
              const iconScale = animatedValue

              const iconContainerStyle = {
                width: iconWidth,
                opacity: iconOpacity,
                transform: [{ scale: iconScale }],
              }

              const handleFilterButtonPress = () => {
                const currentValue = filters[key]

                Animated.timing(buttons[index], {
                  duration: ANIMATION_DURATION,
                  useNativeDriver: false,
                  toValue: currentValue ? 0 : 1,
                }).start(() => {
                  filters.set(key, !currentValue)
                })
              }

              return (
                <TouchableOpacity
                  key={'button-' + index}
                  style={styles.ButtonContainer}
                  activeOpacity={0.75}
                  onPress={() => setTimeout(handleFilterButtonPress, 0)}
                >
                  <Animated.View style={styles.ButtonBackground}>
                    <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                      <Animated.Text style={[styles.ButtonTitle, { color: titleColor }]}>
                        {title}
                      </Animated.Text>
                      <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                        <CrossIcon height={12} width={12} style={styles.Icon}/>
                      </Animated.View>
                    </Animated.View>
                  </Animated.View>
                </TouchableOpacity>
              )
            })}
          </View>
          <View style={styles.TablesTextContainer}>
            <Text style={styles.TablesText}>
              {`${itemTables.length ? `${itemTables.length}` : 'There is no'}   tables running`}
            </Text>
          </View>
          <View style={styles.FlatListContainer}>
            {renderFlatListContent()}
          </View>
        </>
      )
    }

    return (
      <View style={styles.Container}>
        <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
          <View style={{ flex: 1 }} />
        </TouchableWithoutFeedback>
        <View
          style={styles.CloseButtonContainer}
          hitSlop={styles.HitSlop}
        />
        <View style={styles.ContentContainer}>
          <View style={styles.ModalWrapper}>
            <View style={[styles.GameVariantBadge, badgeColors]}>
              <Text style={styles.GameVariantContent}>{item && getGameVariant(item.gameId).toUpperCase()}</Text>
            </View>
            <View style={styles.ModalHeaderContainer}>
              <View style={styles.ModalHeaderContent}>
                <View style={styles.ModalHeaderContentValues}>
                  <BlindsIcon height={18} width={18}/>
                  <Text style={styles.ContentValue}>
                    {item && item.smallBlind}/{item && item.bigBlind}
                  </Text>
                </View>
                <Text style={styles.ContentText}>Blinds</Text>
              </View>
              <View style={styles.ModalHeaderContent}>
                <View style={styles.ModalHeaderContentValues}>
                  <PlayerLogo height={18} width={18}/>
                  <Text style={styles.ContentValue}>
                    {item && item.playersCount}
                    {item && item.playersCount > 0 && '+'}
                  </Text>
                </View>
                <Text style={styles.ContentText}>Playing</Text>
              </View>
              <View style={styles.ModalHeaderContent}>
                <View style={styles.ModalHeaderContentValues}>
                  <StakesIcon height={18} width={18}/>
                  <Text style={styles.ContentValue}>{item && item.minBuyIn}K</Text>
                </View>
                <Text style={[styles.ContentText, styles.AlignSelf]}>Min Buy-in</Text>
              </View>
            </View>
            {renderContent(internetConnectionStatus)}
          </View>
        </View>
      </View>
    )
  }
)
