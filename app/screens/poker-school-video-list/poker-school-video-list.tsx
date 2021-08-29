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
  const { video, chapterDetails } = store.PokerSchoolStore.Courses
  return (
    <ScrollView style={styles.Container}>
      {video.map((item, index) => {
        return (
          <LessonCard key={index}
            lessonTitle={item.description}
            lessonNumber={item.title}
            duration={item.duration}
            source={{ uri: item.thumbnail }}
            onPress={() => navigation.navigate('PokerSchoolVideoPlayer', {
              title: 'In progress',
              description: 'Work is In Progress',
              videoURL: 'aE4E-6HSKk4',
              list: chapterDetails.videoAndQuiz
            })} />
        )
      },
      )}
    </ScrollView>
  )
})
