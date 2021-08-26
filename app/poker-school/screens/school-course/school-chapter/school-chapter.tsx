import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import {
  Alert,
  Animated,
  InteractionManager,
  TouchableOpacity,
  View,
  BackHandler,
  Text,
  Image,
  ScrollView, ViewStyle, Easing,
} from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomSafeAreaView, LoadProgress,
  ScreenHeader,
} from '@components'
import { Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
import { SchoolChapterNavigator } from '../../../../navigation/school-chapter-navigator'
import { styles } from './school-chapter.style'
import { PromotionalCard } from '../../../components/promotional-card/promotional-card'
import { useStores } from '@models'

export interface SchoolChapterProps {
  route: {
    params: {
      chapterId: string
    }
  }
}

const screenId = 'SchoolChapter'

const IMAGE_MAX_WIDTH = 500

export const SchoolChapter: FunctionComponent<SchoolChapterProps> = observer(({ route }) => {
  const store = useStores()
  const [isLoading, setIsLoading] = useState(true)
  const { fetchChapterDetails, chapterDetails } = store.SchoolRootStore.SchoolCoursesStore
  const { homeBanners } = store.SchoolRootStore.SchoolHomeStore
  const chapterId = route.params.chapterId

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchChapterDetails(screenId, chapterId)
      setIsLoading(false)
    })()
  }, [])

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={chapterDetails.name}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white} />
      {isLoading ? <LoadProgress/>
        : <ScrollView style={styles.Container}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.Tag}>{chapterDetails.gameType}</Text>
            <Text style={styles.Tag}>{chapterDetails.audience}</Text>
            <View style={{ flex: 1 }} />
          </View>
          <Text numberOfLines={2}
          // lineBreakMode={'tail'}
            style={styles.Title}>{chapterDetails.description}</Text>
          <View style={{ height: 430 }}>
            <SchoolChapterNavigator />
          </View>
          <View style={{
            marginTop: 24,
          }}>
            <PromotionalCard data={homeBanners} onPress={() => Alert.alert('To be discuss')}/>
          </View>
        </ScrollView>
      }
    </View>

  )
})
