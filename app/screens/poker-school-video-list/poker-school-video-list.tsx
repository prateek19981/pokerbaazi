import React from 'react'
import { ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { LessonCard } from '../../poker-school/components/lesson-card/lesson-card'

import { styles } from './poker-school-video-list.style'

export interface VideoListProps {
  title?: string
}

export const PokerSchoolVideoList: React.FunctionComponent<VideoListProps> = observer(() => {

  const store = useStores()
  const navigation = useNavigation()
  const { videos, chapterDetails } = store.PokerSchoolStore.Courses

  const onPress = (item) => navigation.navigate('PokerSchoolVideoPlayer', {
    id: item.id,
    title: item.title,
    description: item.description,
    videoURL: item.url.split('v=')[1],
    list: chapterDetails.videoAndQuiz,
  })

  return (
    <ScrollView style={styles.Container}>
      {videos.map((item, index) => {
        return (
          <LessonCard key={index}
            lessonTitle={item.description}
            lessonNumber={item.title}
            duration={item.duration}
            source={{ uri: item.thumbnail }}
            onPress={() => onPress(item)} />
        )
      },
      )}
    </ScrollView>
  )
})
