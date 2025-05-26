import { PortalHost } from '@gorhom/portal'
import React, { useCallback, memo, useState, useEffect, useRef, FC } from 'react'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { View } from 'react-native'
import { styles } from './lobby-m-site.styles'
import { CustomFastText, CustomTouchableOpacity, IconHeader, ReanimatedFlatList, ScreenHeaderScrollable } from '@components'
import { MSiteSection } from './components/m-site-section'
import { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import { deeplinkNavigate } from '@utils'
import { MSiteLoader } from './components/m-site-loader'
import { getMSitePage } from './utils/m-site-utils'

interface MSiteComponentProps {
  route: {
    params: {
      mSiteFileName: string
      onBackButtonPress?: () => void
      goBackRoute?: any
      goBackRouteParams?: any
      showEV?: boolean
    }
  }
  navigation: any
}

const MSiteComponent: FC<MSiteComponentProps> = (props) => {
  const { route, navigation } = props
  const { onBackButtonPress, goBackRoute, goBackRouteParams, showEV = false } = route?.params || {}
  const store = useStores()
  const { colors } = useTheme()
  const scrollY = useSharedValue(0)
  const [data, setData] = useState<Array<any> | null>()
  const [isLoading, setIsLoading] = useState(true)
  const [theme, setTheme] = useState<any>()
  const { isEvCashoutEnabled, dynamicMSiteEnabled } = store.AppStaticConfigStore?.evCashoutConfig || {}

  const keyExtractor = (item: { key: any }, index: number): string => `section-${item.key}-${index}`

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = y
  })

  const fetchMSiteData = useRef(async (fileName: string) => {
    setIsLoading(true)
    if (isEvCashoutEnabled && dynamicMSiteEnabled) {
      await store.EVSavingsStore.getTableHistory()
    }
    const remoteData = await store.AppStaticConfigStore.getMSiteConfig(fileName)
    if (remoteData) {
      setData(remoteData.sections)
      setTheme(remoteData.theme)
    } else {
      const localData: any = getMSitePage(fileName)
      setData(localData?.sections)
      setTheme(localData?.theme)
    }
    setIsLoading(false)
  }).current

  const navigateTo = useRef((navigationData: DeeplinkNavigationDataType) => {
    deeplinkNavigate(navigationData)
  }).current

  const onFloatingButtonPress = useRef((sectionRedirection: DeeplinkNavigationDataType) => {
    if (sectionRedirection) {
      navigateTo(sectionRedirection)
    }
  }).current

  useEffect(() => {
    fetchMSiteData(route?.params?.mSiteFileName)
  }, [])

  const renderItem = useCallback(({ item }) => <MSiteSection section={item} scrollY={scrollY} navigateTo={navigateTo} showEV={showEV}/>, [])

  const onHeaderBackPress = (): void => {
    if (onBackButtonPress) {
      onBackButtonPress()
    } else if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }

  return (
    <View style={[styles.Container, theme?.containerStyle]}>
      {isLoading
        ? (
          <MSiteLoader />
        )
        : (
          <>
            <ReanimatedFlatList
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              onScroll={onScrollListener}
              horizontal={false}
              data={data || []}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              alwaysBounceVertical={true}
              bounces={true}
              style={styles.FlatList}
            />
            <ScreenHeaderScrollable
              scrollY={scrollY}
              containerBackgroundColor={theme?.containerBackgroundColor}
              scrollableHeaderBackgroundStyle={[styles.ScrollableHeaderBackground, theme?.scrollableHeaderBackgroundStyle]}
              backButtonColor={theme?.backButtonColor || colors.palette.whiteFF}
              onBackButtonPress={onHeaderBackPress}
              fadeTitleOnScroll={theme?.fadeTitleOnScroll}
              title={theme?.headerTitle}
            />
            {theme?.floatingButton && (
              <CustomTouchableOpacity
                style={[styles.FloatingButtonContainer, theme?.floatingButton?.floatingButtonContainerStyle]}
                onPress={() => onFloatingButtonPress(theme?.floatingButton?.sectionRedirection)}
              >
                <CustomFastText style={[styles.FloatingButtonText, theme?.floatingButton?.floatingButtonTextStyle]}>
                  {theme?.floatingButton?.title || 'Cash Lobby'}
                </CustomFastText>
                <IconHeader
                  icon={theme?.floatingButton?.iconName || 'header-back'}
                  color={theme?.floatingButton?.iconColor}
                  size={theme?.floatingButton?.iconSize || 24}
                  style={[styles.FloatingButtonIcon, theme?.floatingButton?.floatingButtonIconStyle]}
                />
              </CustomTouchableOpacity>
            )}
          </>
        )}
      <PortalHost name={'EVSavings'} />
    </View>
  )
}

export const LobbyMSite = memo(MSiteComponent)
