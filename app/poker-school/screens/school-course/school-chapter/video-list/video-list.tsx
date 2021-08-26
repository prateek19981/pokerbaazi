import * as React from 'react'
import { ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { styles } from './video-list.style'
import { LessonCard } from '../../../../components/lesson-card/lesson-card'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

export interface VideoListProps {
  title?: string
}
const data = [
  {
    duration: '15:20',
    description: 'ac mollis est mollis id. Nullam leo massa, efficitur sed ac mollis ...',
    title: 'hello',
  }, {
    duration: '2:48',
    description: 'ac mollis est mollis id. Nullam leo massa, efficitur sed ac mollis ...',
    title: 'test',
  }, {
    duration: '2:48',
    description: 'ac mollis est mollis id. Nullam leo massa, efficitur sed ac mollis ...',
    title: 'null',
  },
]

export const VideoList: React.FunctionComponent<VideoListProps> = observer((props) => {

  const rootStore = useStores()
  const { video } = rootStore.SchoolRootStore.SchoolCoursesStore
  const navigation = useNavigation()
  const { chapterDetails } = rootStore.SchoolRootStore.SchoolCoursesStore

  return (
    <ScrollView style={styles.Container}>
      {video.map((item, index) => {
        return (
          <LessonCard key={index}
            lessonTitle={item.description}
            lessonNumber={item.title}
            duration={item.duration}
            source={{ uri: item.thumbnail }}
            onPress={() => navigation.navigate('SchoolLessonPlayer', {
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
