import debounce from 'lodash/debounce'
import React, { useCallback, useRef, useState } from 'react'
import { BlurView } from '@react-native-community/blur'
import { Keyboard } from 'react-native'
import {
  CustomFastText,
  CustomFlatList,
  CustomLinearGradient,
  CustomTextInput,
  CustomTouchableOpacity,
  CustomView,
  GenericErrorLottie,
  Icon,
  LoadProgress,
  NPSHeaderBackground,
  ScreenHeader
} from '@components'
import { FEATURED_GRADIENT_COLORS, styles } from './nps-search-daily-winners.styles'
import { DATE_FORMAT, Device, formatDate, images, Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { colors } from '@theme'
import { SVGS } from '@assets'
import { useNavigation } from '@react-navigation/native'
import { SearchTournamentItem } from './nps-search-daily-winners.props'
import { translate } from '@translate'
import { useStores } from '@models'

export const NPSSearchDailyWinners: React.FC = () => {
  const navigation = useNavigation()
  const store = useStores()
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [tournaments, setTournaments] = useState([])
  const isSearchInitiated = searchQuery !== ''

  const requestIdRef = useRef(0)

  const renderItem = ({ item }: { item: SearchTournamentItem }) => {
    const onPressTournament = (): void => {
      navigation.navigate('NPSWinnersFinalTable', {
        tournamentId: item.tournamentId,
        tournamentName: item.tournamentName,
        startDate: item.startDate
      })
      trackEventCleverTap(TRACK_EVENTS.NPS_WINNER_FT_CLICKED, store.AuthStore, {
        tournament_name: item.tournamentName,
        tournament_id: item.tournamentId,
        screen: 'nps_daily_winner_search_screen',
        action: 'final_table'
      })
    }

    return (
      <CustomTouchableOpacity style={styles.TournamentItemContainer} onPress={onPressTournament} >
        <CustomFastText numberOfLines={2} style={styles.TournamentName}>{item?.tournamentName}</CustomFastText>
        <CustomFastText style={styles.TournamentDate}>{formatDate(item?.startDate, DATE_FORMAT.DD_Mmm_YYYY)}</CustomFastText>
        {!!item.isFeatured && <CustomView style={styles.FeaturedContainer}>
          <CustomLinearGradient colors={FEATURED_GRADIENT_COLORS} style={styles.GradientBackground}/>
          <CustomFastText style={styles.FeaturedText}>{translate('nps.featured')}</CustomFastText>
        </CustomView>}
      </CustomTouchableOpacity>
    )}

  const clearTournaments = (): void => {
    tournaments.length && setTournaments([])
  }
  const fetchSearchData = async (str: string): Promise<void> => {
    const currentRequestId = ++requestIdRef.current
    try {
      setIsLoading(true)
      const data = await store.NPSStore.fetchNPSTournamentsWithName(str)
      if (currentRequestId === requestIdRef.current) {
        setTournaments(data || [])
      }
    } catch (e) {
      Logger.log('[nps]: error in fetchSearchData, ', JSON.stringify(e))
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setIsLoading(false)
      }
    }
  }

  // Debounce the API call so that it is only fired 300ms after the user stops typing.
  const debouncedSearch = useCallback(
    debounce((text: string) => {
      fetchSearchData(text)
    }, 300),
    []
  )

  const onChangeText = (text: string): void => {
    if (text !== searchQuery) {
      setSearchQuery(text)
      debouncedSearch(text)
    }
  }

  const handleClearSearchButtonPress = (): void => {
    setSearchQuery('')
    clearTournaments()
  }

  return (
    <CustomTouchableOpacity style={styles.Container} activeOpacity={1} onPress={() => Keyboard.dismiss()}>
      <NPSHeaderBackground />
      <ScreenHeader
        containerStyle={styles.ScreenHeaderContainer}
        centerComponent={<CustomFastText style={styles.NPSHeaderTitle}>{translate('nps.searchTournaments.header')}</CustomFastText>}
      />
      <CustomView style={styles.SearchAndBlurContainer} >
        {
          Device.isIOS
            ? <BlurView style={styles.BlurBackgroundIos} blurAmount={20} blurType={'extraDark'} />
            : <CustomView style={styles.BlurBackgroundAndroid} />
        }
        <CustomView style={styles.SearchContainer}>
          <SVGS.FilterSearchIcon height={16} width={16} fill={colors.palette.greyD3D} />
          <CustomTextInput
            autoFocus
            value={searchQuery}
            onChangeText={onChangeText}
            style={styles.InputStyle}
            keyboardType={'default'}
            placeholder={translate('nps.searchTournaments.placeholder')}
            placeholderTextColor={colors.palette.grey909}
            autoCorrect={false}
          />
          {!!isSearchInitiated && <CustomTouchableOpacity
            style={styles.ClearSearchContainer}
            onPress={handleClearSearchButtonPress}
          >
            <Icon name={'header-cross'} size={16} color={colors.palette.white} />
          </CustomTouchableOpacity>
          }
        </CustomView>
      </CustomView>
      {
        isLoading
          ? <LoadProgress/>
          : !tournaments.length
            ? isSearchInitiated
              ? <GenericErrorLottie
                detail={translate('nps.searchTournaments.noDataTitle')}
                info={translate('nps.searchTournaments.noDataInfo')}
                style={styles.ErrorImage}
                errorDetailStyle={styles.ErrorDetailStyle}
                errorInfoStyle={styles.ErrorInfoStyle}
                lottieSource={images.image_ipm_no_internet}
                isLottie={false}
                isImage={true}
              />
              : <></>
            :
            <CustomFlatList
              style={styles.Flatlist}
              contentContainerStyle={styles.ContentContainer}
              data={tournaments}
              renderItem={renderItem}
              onScrollBeginDrag={() => Keyboard.dismiss()}
              keyExtractor={item => String(item.tournamentId)}
              keyboardShouldPersistTaps='always'
            />
      }
    </CustomTouchableOpacity>
  )
}