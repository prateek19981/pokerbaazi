import React, { useCallback, memo, useState, useEffect, useRef } from 'react'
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
    }
  }
  navigation: any
}

const MSiteComponent = (props: MSiteComponentProps) => {
  const { route, navigation } = props
  const { onBackButtonPress, goBackRoute, goBackRouteParams } = route?.params || {}
  const store = useStores()
  const { colors } = useTheme()
  const scrollY = useSharedValue(0)
  const [data, setData] = useState<Array<any> | null>()
  const [isLoading, setIsLoading] = useState(true)
  const [theme, setTheme] = useState<any>()

  const keyExtractor = (item: { key: any }, index: any) => `section-${item.key}-${index}`

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = y
  })

  const fetchMSiteData = useRef(async (fileName) => {
    setIsLoading(true)
    const data = await store.AppStaticConfigStore.getMSiteConfig(fileName)
    if (data) {
      setData(data.sections)
      setTheme(data.theme)
    } else {
      const localData: any = getMSitePage(fileName)
      setData(localData.sections)
      setTheme(localData.theme)
    }
    setIsLoading(false)
  }).current

  const navigateTo = useRef((data: DeeplinkNavigationDataType) => {
    deeplinkNavigate(data)
  }).current

  const onFloatingButtonPress = useRef((sectionRedirection) => {
    if (sectionRedirection) {
      navigateTo(sectionRedirection)
    }
  }).current

  useEffect(() => {
    fetchMSiteData(route?.params?.mSiteFileName)
  }, [])

  const renderItem = useCallback(({ item }) => {
    return <MSiteSection section={item} scrollY={scrollY} navigateTo={navigateTo} />
  }, [])

  const onHeaderBackPress = () => {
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
      {isLoading ? (
        <MSiteLoader />
      ) : (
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
            scrollableHeaderBackgroundStyle={[styles.ScrollableHeaderBackground, theme?.scrollableHeaderBackgroundStyle]}
            backButtonColor={theme?.backButtonColor || colors.palette.whiteFF}
            onBackButtonPress={onHeaderBackPress}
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
    </View>
  )
}

export const LobbyMSite = memo(MSiteComponent)
