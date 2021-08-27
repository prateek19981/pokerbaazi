import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import {
  View,
  Text, ScrollView,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import {
  Button,
  CustomSafeAreaView, LoadProgress,
  ScreenHeader,
} from '@components'
import { Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
import { styles } from './school-individual-course.style'
import ChapterIcon from './assets/chapter-icon.svg'
import QuizIcon from './assets/quiz-icon.svg'
import Video from './assets/video-icon.svg'
import { CourseCard } from '../../components/course-card/course-card'
import { useStores } from '@models'

export interface SchoolIndividualCourseProps {
  route: {
    params: {
      courseId: string
    }
  }
}

const screenId = 'SchoolIndividualCourse'

const IMAGE_MAX_WIDTH = 500
const promotionalData = [
  {
    id: 1,
    promotionalTitle: 'Play Cash Games',
    promotionalSubTitle: 'Instant money withdrawal',
    buttonBackgroundColor: colors.palette.grey41,
    backgroundImage3x: './assets/cash-games.png',
  },
  {
    id: 2,
    promotionalTitle: 'Play Freerolls',
    promotionalSubTitle: 'Instant money withdrawal',
    buttonBackgroundColor: colors.palette.brownB1,
    backgroundImage3x: './assets/cash-games.png',
  },
  {
    id: 3,
    promotionalTitle: 'Play Featured Tournament',
    promotionalSubTitle: 'Instant money withdrawal',
    buttonBackgroundColor: colors.palette.brownAD7,
    backgroundImage3x: './assets/cash-games.png',
  },
]
export const SchoolIndividualCourse: FunctionComponent<SchoolIndividualCourseProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const store = useStores()
  const [isLoading, setIsLoading] = useState(true)
  const { fetchCoursesDetails, IndividualCourseDetail } = store.SchoolRootStore.SchoolCoursesStore
  const courseId = route.params.courseId
  const [showMoreButton, setShowMoreButton] = useState(false)
  const [textShown, setTextShown] = useState(false) // To show ur remaining Text
  const [numLines, setNumLines] = useState(undefined)

  // useEffect(() => {
  //   fetchCoursesDetails(screenId, courseId)
  // }, [])

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchCoursesDetails(screenId, courseId)
      setIsLoading(false)
    })()
  }, [])

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  const onTextLayout = useCallback(
    (e) => {
      if (e.nativeEvent.lines.length > 3 && !textShown) {
        setShowMoreButton(true)
        setNumLines(3)
      }
    },
    [textShown],
  )

  const toggleTextShown = () => {
    setTextShown(!textShown)
  }

  return (
    <CustomSafeAreaView style={styles.MainContainer} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={'Courses'}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white} />
      {isLoading ? <LoadProgress/>
        : <View style={{ flex: 1 }}>
          <View style={styles.Container}>

            <View style={styles.TagContainer}>
              <Text style={styles.Tag}>{IndividualCourseDetail.type}</Text>
              {/* <Text style={styles.Tag}>{IndividualCourseDetail.audience}</Text> */}
              <View style={styles.FX} />
            </View>
            <Text numberOfLines={2}
              lineBreakMode={'tail'}
              style={styles.Title}>{IndividualCourseDetail.name}</Text>

            <Text style={styles.DescriptionTitle}>DESCRIPTION</Text>
            <Text onTextLayout={onTextLayout}
              numberOfLines={numLines}
              style={{ lineHeight: 20, fontSize: 12 }}
              ellipsizeMode='tail'>
              {IndividualCourseDetail.description}
            </Text>

            {showMoreButton ? (
              <Text onPress={toggleTextShown} style={styles.ToggleText}>
                {textShown ? 'Read Less' : 'Read More'}
              </Text>
            ) : null}
          </View>

          <ScrollView style={styles.Scroll}>

            <Text style={styles.ChapterContains}>What You’ll
              Get</Text>
            <View style={styles.ContentContainer}>
              <View style={{ alignItems: 'center' }}>
                <ChapterIcon size={22} />
                <Text style={styles.ContainingText}>{IndividualCourseDetail.chapterCount} Chapter</Text>
              </View>

              <View style={{ alignItems: 'center' }}>
                <Video />
                <Text style={styles.ContainingText}>{IndividualCourseDetail.videoCount} Videos</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <QuizIcon />
                <Text style={styles.ContainingText}>{IndividualCourseDetail.quizCount} Quizzes</Text>
              </View>
            </View>
            <Button title={'WATCH NOW'}
              icon={<Icon name={'play'} color={colors.palette.blue28} style={{ marginRight: 10 }}/>}
              type={'outline'}
              titleStyle={styles.ButtonTitle}
              buttonStyle={styles.WatchButton} />
            {IndividualCourseDetail.chapter.length ? <View>
              <Text style={styles.ChapterHeader}>Chapters</Text>
              <View style={{ paddingBottom: 24 }}>
                {IndividualCourseDetail.chapter.map((chapter, index) => {
                  return (
                    <CourseCard courseTitle={chapter.chapterName}
                      onPress={() =>
                        navigation.navigate('SchoolChapter', { chapterId: chapter.chapterId })}
                      source={{ uri: `${chapter.chapterThumbnail}` }}
                      videoCount={chapter.videoCount}
                      quizCount={chapter.quizCount}
                      key={index}
                      style={{ marginTop: 0 }}
                    />
                  )
                })}
              </View>

            </View> : null}
            {/* {promotionalData.length ? <View style={{ */}
            {/*  // marginHorizontal: 18, */}
            {/*  marginTop: 24, */}
            {/* }}> */}
            {/*  <PromotionalCard data={promotionalData} /> */}
            {/* </View> : null} */}
          </ScrollView>

        </View>}
    </CustomSafeAreaView>
  )
})
