import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import {
  View,
  ScrollView, Text, Pressable,
} from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomSafeAreaView, LoadProgress, ScreenHeader, StatusBar,
} from '@components'
import { CustomSvg, Device } from '@utils'
import { colors } from '@theme'
import { styles } from './feeds.style'
import { FilterButtons } from '../../components/filter-buttons/filter-buttons'
import YoutubePlayer, { YoutubeIframeRef } from 'react-native-youtube-iframe'
import { useStores } from '@models'

export interface SchoolFeedsProps {
}

const screenId = 'SchoolFeeds'

const IMAGE_MAX_WIDTH = 500
const filter = [
  { name: 'all', title: 'ALL' },
  { name: 'hello', title: 'Beginner' },
  { name: 'world', title: 'Strategy' },
  { name: 'world122', title: 'Advance' },
  { name: 'world123', title: 'Intermediate' },
]

export const SchoolFeeds: FunctionComponent<SchoolFeedsProps> = observer(props => {
  const playerRef = useRef<YoutubeIframeRef>({})
  const isFocused = useIsFocused()
  const [isLoading, setIsLoading] = useState(true)
  const filterRef = useRef({ selectedFilter: 'all' }).current
  const navigation = useNavigation()
  const [playing, setPlaying] = useState(null)
  const store = useStores()
  const { feeds, fetchFeeds, filteredFeedsData, getFilteredFeeds, feedFilters } = store.SchoolRootStore.SchoolFeedsStore
  const onBuffer = () => {
    return (
      <LoadProgress />
    )
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchFeeds(screenId)
      setIsLoading(false)
    })()
  }, [])

  const videoError = () => {
    return (<View>
      <Text>Error</Text>
    </View>)
  }

  const onStateChange = useCallback((state) => {
    if (state === 'ended') {
      setPlaying(false)
      navigation.navigate('SchoolCourses') // Thanks screen
    }
  }, [])
  const getDataFilter = async (selectedFilter) => {
    getFilteredFeeds(selectedFilter)
    filterRef.selectedFilter = selectedFilter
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
          <FilterButtons filters={feedFilters} style={{ paddingVertical: 15 }} setDataFilter={getDataFilter} />

          <ScrollView>
            {filteredFeedsData.map((item, index) => {
              const url = item.youtubeURL.split('v=')[1]
              return (
                <View key={index}>
                  <View style={{ backgroundColor: colors.palette.black00 }}>
                    <YoutubePlayer height={Device.horizontalScale(211)}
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
