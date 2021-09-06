import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View, ScrollView, Text } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomSafeAreaView,
  LoadProgress,
  ScreenHeader,
  StatusBar,
  CustomYoutubeIframe,
  YoutubeIframeRef,
  FilterButtonsMultple,
  GenericErrorLottie,
} from '@components'
import { Device, images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-school-feeds.style'
import { translate } from '@translate'

export interface PokerSchoolFeedsProps {}
const screenId = 'PokerSchoolFeeds'

export const PokerSchoolFeeds: FunctionComponent<PokerSchoolFeedsProps> = observer(() => {
  const isFocused = useIsFocused()
  const store = useStores()

  const [isLoading, setIsLoading] = useState(true)
  const [playing, setPlaying] = useState(null)
  const playerRef = useRef<YoutubeIframeRef[]>([])

  const { filteredFeeds, feedFilters } = store.PokerSchoolStore.Feeds

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Feeds.fetchFeeds(screenId)
      setIsLoading(false)
    })()
  }, [])

  const getDataFilter = async (selectedFilter) => {
    store.PokerSchoolStore.Feeds.getFilteredFeeds(selectedFilter)
  }

  const onChange = (event, index) => {
    if (event === 'playing') {
      setPlaying(index)
    } else if (event === 'ended') {
      setPlaying(null)
    }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <CustomSafeAreaView style={styles.MainContainer} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={'Feed'}
        backgroundColor={colors.palette.white}
        barStyle={'dark-content'}
        showBackButton={false}
      />
      {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}
      {isLoading ? <LoadProgress />
        : filteredFeeds.length ? <>
          <FilterButtonsMultple filters={feedFilters} style={styles.Filter} setDataFilter={getDataFilter} />
          <ScrollView>
            {filteredFeeds.map((item, index) => {
              const url = item.youtubeURL.split('v=')[1]
              return (
                <View key={index}>
                  <View style={styles.IframeContainer}>
                    <CustomYoutubeIframe height={Device.horizontalScale(211)}
                      videoId={url}
                      key={index}
                      ref={playerRef[index]}
                      onChangeState={(event) => onChange(event, index)}
                      play={index === playing}
                    />
                  </View>

                  <View style={styles.DescriptionContainer}>
                    <Text numberOfLines={2} lineBreakMode={'tail'}>{item.title}
                    </Text>
                    <View style={styles.Description}>
                      <Text style={styles.ViewsText}>
                          3456 views
                      </Text>
                      <Text style={[styles.ViewsText, styles.MarginDot]}>·</Text>
                      <Text style={styles.ViewsText}>2 days ago</Text>
                    </View>
                  </View>
                </View>
              )
            })
            }
          </ScrollView>
        </> : <View style={styles.EmptyStateMessage}>
          {listEmptyComponent()}
        </View>
      }
    </CustomSafeAreaView>
  )
})
