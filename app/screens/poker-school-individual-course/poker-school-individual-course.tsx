import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { View, Text, ScrollView, } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Button, CustomSafeAreaView, LoadProgress, ScreenHeader, } from '@components'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import ChapterIcon from '../poker-school-courses/assets/chapter-icon.svg'
import QuizIcon from '../poker-school-courses/assets/quiz-icon.svg'
import Video from '../poker-school-courses/assets/video-icon.svg'
import { CourseCard } from '../../poker-school/components/course-card/course-card'

import { styles } from './poker-school-individual-course.style'

export interface SchoolIndividualCourseProps {
  route: {
    params: {
      courseId: string
    }
  }
}

const screenId = 'PokerSchoolIndividualCourse'

export const PokerSchoolIndividualCourse: FunctionComponent<SchoolIndividualCourseProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const store = useStores()

  const courseId = route.params.courseId

  const [isLoading, setIsLoading] = useState(true)
  const [showMoreButton, setShowMoreButton] = useState(false)
  const [textShown, setTextShown] = useState(false) // To show ur remaining Text
  const [numLines, setNumLines] = useState(undefined)

  const { individualCourseDetail } = store.PokerSchoolStore.Courses

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Courses.fetchCoursesDetails(screenId, courseId)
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
      {
        isLoading
          ? <LoadProgress/>
          : <View style={styles.FX}>
            <View style={styles.Container}>

              <View style={styles.TagContainer}>
                <Text style={styles.Tag}>{individualCourseDetail.type}</Text>
                {/* <Text style={styles.Tag}>{individualCourseDetail.audience}</Text> */}
                <View style={styles.FX} />
              </View>
              <Text numberOfLines={2}
                lineBreakMode={'tail'}
                style={styles.Title}>{individualCourseDetail.name}</Text>

              <Text style={styles.DescriptionTitle}>DESCRIPTION</Text>
              <Text onTextLayout={onTextLayout}
                numberOfLines={numLines}
                style={{ lineHeight: 20, fontSize: 12 }}
                ellipsizeMode='tail'>
                {individualCourseDetail.description}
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
                  <Text style={styles.ContainingText}>{individualCourseDetail.chapterCount} Chapter</Text>
                </View>

                <View style={{ alignItems: 'center' }}>
                  <Video />
                  <Text style={styles.ContainingText}>{individualCourseDetail.videoCount} Videos</Text>
                </View>
                <View style={{ alignItems: 'center' }}>
                  <QuizIcon />
                  <Text style={styles.ContainingText}>{individualCourseDetail.quizCount} Quizzes</Text>
                </View>
              </View>
              <Button title={'WATCH NOW'}
                icon={<Icon name={'play'} color={colors.palette.blue28} style={{ marginRight: 10 }}/>}
                type={'outline'}
                titleStyle={styles.ButtonTitle}
                buttonStyle={styles.WatchButton} />
              {
                individualCourseDetail.chapters?.length
                  ? <View>
                    <Text style={styles.ChapterHeader}>Chapters</Text>
                    <View style={{ paddingBottom: 24 }}>
                      {
                        individualCourseDetail.chapters.map((chapter, index) => {
                          return (
                            <CourseCard courseTitle={chapter.chapterName}
                              onPress={() => navigation.navigate('PokerSchoolChapter', { chapterId: chapter.chapterId })}
                              source={{ uri: `${chapter.chapterThumbnail}` }}
                              videoCount={chapter.videoCount}
                              quizCount={chapter.quizCount}
                              key={index}
                              style={{ marginTop: 0 }}
                            />
                          )
                        })
                      }
                    </View>

                  </View>
                  : null
              }
              {/* {promotionalData.length ? <View style={{ */}
              {/*  // marginHorizontal: 18, */}
              {/*  marginTop: 24, */}
              {/* }}> */}
              {/*  <PromotionalCard data={promotionalData} /> */}
              {/* </View> : null} */}
            </ScrollView>

          </View>
      }
    </CustomSafeAreaView>
  )
})
