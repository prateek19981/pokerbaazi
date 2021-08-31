import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View, ScrollView, Text, } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomSafeAreaView, LoadProgress, ScreenHeader, StatusBar, CustomYoutubeIframe, YoutubeIframeRef, FilterButtonsMultple } from '@components'
import { Device } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-school-feeds.style'

export interface PokerSchoolFeedsProps {}
const screenId = 'PokerSchoolFeeds'

export const PokerSchoolFeeds: FunctionComponent<PokerSchoolFeedsProps> = observer(() => {
  const isFocused = useIsFocused()
  const store = useStores()

  const [isLoading, setIsLoading] = useState(true)
  const [playing, setPlaying] = useState(null)
  const playerRef = useRef<YoutubeIframeRef[]>([])

  // const filterRef = useRef({ selectedFilter: 'all' }).current

  const { filteredFeedsData, feedFilters } = store.PokerSchoolStore.Feeds

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Feeds.fetchFeeds(screenId)
      setIsLoading(false)
    })()
  }, [])

  const getDataFilter = async (selectedFilter) => {
    store.PokerSchoolStore.Feeds.getFilteredFeeds(selectedFilter)
    // filterRef.selectedFilter = selectedFilter
  }

  return (
    <CustomSafeAreaView style={styles.MainContainer} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={'Feed'}
        backgroundColor={colors.palette.white}
        barStyle={'dark-content'}
      />
      {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}
      {isLoading ? <LoadProgress />
        : <>
          <FilterButtonsMultple filters={feedFilters} style={styles.Filter} setDataFilter={getDataFilter} />
          <ScrollView>
            {filteredFeedsData.map((item, index) => {
              const url = item.youtubeURL.split('v=')[1]
              return (
                <View key={index}>
                  <View style={{ backgroundColor: colors.palette.black00 }}>
                    <CustomYoutubeIframe height={Device.horizontalScale(211)}
                      videoId={url}
                      key={index}
                      ref={playerRef[index]}
                      onChangeState={(event) => {
                        if (event === 'playing') {
                          setPlaying(index)
                        } else if (event === 'ended') {
                          setPlaying(null)
                        }
                      }}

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
                      <Text style={[styles.ViewsText, { marginHorizontal: 5 }]}>·</Text>
                      <Text style={styles.ViewsText}>2 days ago</Text>
                    </View>
                  </View>
                </View>
              )
            })
            }
          </ScrollView>
        </>
      }
    </CustomSafeAreaView>
  )
}
  ,
)
