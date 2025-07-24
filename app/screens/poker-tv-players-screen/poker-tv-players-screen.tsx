import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { FC, useState, useEffect, useRef, useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { Keyboard } from 'react-native'

import { CustomFastText, CustomFlatList, CustomImage, CustomPressable, CustomText, CustomTextInput, CustomTouchableOpacity, CustomView, Icon, PokerTvNetworkError, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { styles } from './poker-tv-players-screen.styles.ts'
import { StackActions, useNavigation } from '@react-navigation/native'
import { getImage, SVGS } from '@assets'
import * as Loader from './components/player-screen-loader'
import { PokerTvError } from '../poker-tv-home/components'
import { translate } from '@translate'
interface PokerTvPlayersScreenProps {
  route: {
    params: {
      title?: string
      groupType?: 'category' | 'player' | 'tag' | null
      groupId?: number
      selectedTab?: 'poker_tv' | 'learn'
      placeholder?: string
    }
  }
}
const ListEmptyComponent: React.FC<{ searchQuery: string }> = React.memo(({ searchQuery }) => (
  <CustomView style={styles.NoResultContainer}>
    <CustomView style={styles.NoResultImageContainer}>
      <CustomImage source={getImage('modal_error_try_again')} style={styles.NoResultImage} />
    </CustomView>
    <CustomView style={styles.NoResultTextContainer}>
      <CustomFastText style={styles.NoResultText}>{translate('pokerTv.playerNoResult')}</CustomFastText>
      <CustomText numberOfLines={1} style={styles.NoResultHighlightedText}>{`"${searchQuery.trim()}"`}</CustomText>
    </CustomView>
  </CustomView>
))

export const PokerTvPlayersScreen: FC<PokerTvPlayersScreenProps> = observer((props) => {
  const { title = '', groupType = null, groupId = null, selectedTab = 'poker_tv', placeholder } = props.route.params || {}
  const { colors } = useTheme()
  const store = useStores()
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const isSearchInitiated = searchQuery !== ''
  const navigation = useNavigation()
  const [playerData, setPlayerData] = useState<{ name: string }[]>([])
  const [isFocused, setIsFocused] = useState(false)
  const [errorDetails, setErrorDetails] = useState(false)
  const filteredPlayers = playerData.filter(player =>
    player?.name?.toLowerCase?.().includes(searchQuery.toLowerCase().trim())
  )

  const fetchPlayersData = async (): Promise<void> => {
    try {
      setIsLoading(true)
      setErrorDetails(false)
      const data = await store.PokerTvStore.fetchPokerTvPlayersData(groupType, groupId, selectedTab, store?.AppStateStore?.appLanguage)
      setPlayerData(data || [])
      !data.length && setErrorDetails(true)
      setIsLoading(false)
    } catch (e) {
      Logger.log('[pokerTv]: error in fetchPlayersData, ', JSON.stringify(e))
      setErrorDetails(true)
      setIsLoading(false)
    }
  }

  const setFocus = useRef(() => setIsFocused(true)).current
  const removeFocus = useRef(() => setIsFocused(false)).current
  const handleClearSearchButtonPress = useRef((): void => {
    setSearchQuery('')
  }).current

  const onChangeText = useCallback((text: string): void => {
    const normalizedText = text.replace(/\s{2,}/g, ' ')
    if (normalizedText !== searchQuery) {
      setSearchQuery(normalizedText)
    }
  }, [searchQuery])

  const keyExtractor = useRef((item) => item?.name as string).current

  const renderItem = useCallback(({ item }): React.ReactElement => {
    const handlePress = (): void => {
      trackEventCleverTap(TRACK_EVENTS.PLAYER_CLICKED, store.AuthStore, {
        source: 'PokerTvPlayersScreen',
        player_name: item?.name
      })
      const pushAction = StackActions.push('PokerTvSeriesGroup', {
        groupId: item.id,
        title: item?.name,
        groupType: 'player',
        from: selectedTab
      })
      navigation.dispatch(pushAction)
    }
    return (
      <CustomPressable style={styles.ItemContainer} onPress={handlePress}>
        <CustomView style={styles.ImageContainer}>
          <CustomImage source={{ uri: item?.thumbnailUrl }} resizeMode="cover" style={styles.ProfileImageStyle} />
        </CustomView>
        <CustomView style={styles.PlayerNameContainer}>
          <CustomFastText numberOfLines={2} style={styles.NameStyle}>{item?.name}</CustomFastText>
        </CustomView>
      </CustomPressable>
    )
  }, [navigation, selectedTab, store.AuthStore])

  useEffect(() => {
    !store?.PokerTvStore?.hasInternet && Keyboard.dismiss()
  }, [store?.PokerTvStore?.hasInternet])

  useEffect(() => {
    fetchPlayersData()
  }, [])

  if (!store?.PokerTvStore?.hasInternet) {
    return <PokerTvNetworkError
      isFlex
      showHeader
      headerTitle={title}
      buttonTitle={translate('pokerTv.reload')}
      onRetry={fetchPlayersData}
      headerContainerStyle={styles.HeaderContainerStyle}
    />
  }

  return (
    <CustomView style={styles.Container}>
      {!errorDetails && <ScreenHeader title={title} containerStyle={styles.HeaderContainerStyle} />}
      {isLoading
        ? <Loader.LoaderMain />
        : errorDetails
          ? <PokerTvError buttonTitle={translate('pokerTv.reload')} onPress={fetchPlayersData} showHeader={true} headerTitle={title } headerContainerStyle={styles.HeaderContainerStyle} />
          : <>
            <CustomView style={styles.SearchBoxContainer}>
              <CustomView style={styles.SearchAndBlurContainer} >
                <CustomView style={ isFocused ? styles.SearchContainerFocused : styles.SearchContainer}>
                  <SVGS.SearchThin height={16} width={16} />
                  <CustomTextInput
                    value={searchQuery}
                    onChangeText={onChangeText}
                    style={styles.InputStyle}
                    keyboardType={'default'}
                    placeholder={ placeholder || translate('pokerTv.playerInputPlaceholder')}
                    placeholderTextColor={colors.palette.gre7A7}
                    autoCorrect={false}
                    onFocus={setFocus}
                    onBlur={removeFocus}
                  />
                  {!!isSearchInitiated && <CustomTouchableOpacity
                    style={styles.ClearSearchContainer}
                    onPress={handleClearSearchButtonPress}
                  >
                    <Icon name={'icon-cross-round'} size={12} color={colors.palette.white} />
                  </CustomTouchableOpacity>
                  }
                </CustomView>
              </CustomView>
            </CustomView>
            <CustomFlatList
              numColumns={4}
              data={filteredPlayers}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
              style={styles.ContentContainer}
              contentContainerStyle={styles.ContentContainerStyle}
              columnWrapperStyle={styles.ColumnWrapperStyle}
              ListEmptyComponent={<ListEmptyComponent searchQuery={searchQuery}/>}
            />
          </>
      }
    </CustomView>
  )
})