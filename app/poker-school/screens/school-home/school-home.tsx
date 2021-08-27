import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import {
  View,
  ScrollView, Alert, FlatList,
} from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CardView, Carousel, LoadProgress, Pagination, ScreenHeader, StatusBar,
} from '@components'
import { CustomSvg, Device } from '@utils'
import { colors } from '@theme'

import { styles, tinyCarousel } from './school-home.styles'
import { Feeds } from '../../components/feeds'
import { HomeFreeLessons, HeaderSection, Quiz } from '../../components'
import { HomeCourseCard } from '../../components/home-course-card/home-course-card'
import { useStores } from '@models'
import { PromotionalCard } from '../../components/promotional-card/promotional-card'
import moment from 'moment'
import { TinyCard } from '../../../screens/lobby-home/components'

export interface SchoolHomeProps {
}

const screenId = 'SchoolHome'

const IMAGE_MAX_WIDTH = 500

export const SchoolHome: FunctionComponent<SchoolHomeProps> = observer(props => {
  const navigation = useNavigation()
  const flatListRef = React.useRef(null)

  const rootStore = useStores()
  const [isLoading, setIsLoading] = useState(true)
  const { getUserSchoolData } = rootStore.SchoolRootStore
  const { fetchHomeData, homeOrder, homeLiveStream, homeCourses, homeFreeLessons, homeQuizzes, homeBanners } = rootStore.SchoolRootStore.SchoolHomeStore
  const { getQuizStatus, userResponses, updateActiveList } = rootStore.SchoolRootStore.SchoolQuizStore

  const isFocused = useIsFocused()

  // const tinyCarouselData = Object.keys(store?.AppConfigStore?.tinyCarousel || { })

  const authDetails = rootStore.AuthStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await getUserSchoolData(screenId)
      await fetchHomeData(screenId)
      setIsLoading(false)
    })()
  }, [])

  useEffect(() => {
    return navigation.addListener('tabPress', () => {
      flatListRef?.current && flatListRef.current.scrollToIndex({ index: 0 })
    })
  }, [navigation])

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => { return (<Pagination animatedIndex={animatedIndex} total={data.length} />) }, [])

  const DefaultTinyCarouselData = { tinyCarousel1: [{}, {}, {}] }

  const tinyCarouselData = Object.keys({
    'tinyCarousel1':
      [
        {
          name: 'Course',
          imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/invite.png',
          redirectionType: 'SCREEN',
          redirectionParams: {
            redirectionUrl: 'Referral',
          },
        },
        {
          name: 'Progress',
          imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/how-to-play.png',
          redirectionType: 'WEBLINK',
          redirectionParams: {
            redirectionUrl: 'https://www.pokerbaazi.com/gameplay-tutorial',
            browserRedirection: 'internal',
          },
        },
        {
          name: 'Videos',
          imageUri: 'https://mobile.alphabetabox.com/config/assets/tiny-carousel/apt.png',
          redirectionType: 'GAMELISTING',
          redirectionParams: {
            gameType: 'TOURNAMENT',
            subGameType: 'TAB3',
          },
        },
      ],
  })
  const renderTinyItem = useCallback(({ item }) => { return (<TinyCard preset={item} />) }, [])

  const LiveStream = () => {
    return <>{homeLiveStream.map((liveStream) => <Feeds
      // isDisable={}
      key={liveStream.streamId}
      title={liveStream.title}
      tag={liveStream.tags.tag2}
      broadcastDate={moment(liveStream.dateTime, 'dddd MMMM Do YYYY').format('DD MMM, YYYY')}
      broadcastTime={moment(liveStream.dateTime, 'HH:mm:ss').format('h:mm A')}
      thumbnailSource={{ uri: liveStream.thumbnail }} />)}</>
  }

  const quizNavigationHandler = (quizId, quizList) => {
    updateActiveList(quizList)
    if (userResponses[quizId]?.status === 'completed') {
      navigation.navigate('Score', { goBackRoute: 'SchoolHome', quizId })
    } else {
      navigation.navigate('Questionnaire', { goBackRoute: 'Score', quizId })
    }
  }

  const QuizHome = () => {
    return <><HeaderSection title={'Free Quiz'} navigationScreen={'SchoolQuiz'} />
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        <View style={styles.ML} />
        {homeQuizzes.map((quizzes, index) => {
          return (<Quiz title={quizzes.quizTitle}
            question={quizzes.questionCount}
            quizStatus={getQuizStatus(quizzes.quizId)}
            key={quizzes.quizId}
            tileStyle={{ marginRight: 12 }}
            onPress = {() => quizNavigationHandler(quizzes.quizId, homeQuizzes)}
          />
          )
        })}
      </ScrollView></>
  }

  const CourseHome = () => {
    return <><HeaderSection title={'Courses'} navigationScreen={'Courses'} />
      <ScrollView horizontal={true}
        showsHorizontalScrollIndicator={false}
        persistentScrollbar={true}
        focusable={true}>
        <View style={styles.ML} />
        {homeCourses.map((course) => {
          return (<HomeCourseCard title={course.name}
            language={'English, Hindi'}
            thumbnailSource={{ uri: course.thumbnail }}
            videoCount={course.videoCount}
            quizCount={course.quizCount}
            proficiency={course.type}
            onPress={() => navigation.navigate('SchoolIndividualCourse', { courseId: course.courseId })}
            key={course.courseId}
          />
          )
        })}
      </ScrollView></>
  }

  const FreeLessonHome = () => {
    return <><HeaderSection title={'Free Lessons'} navigationScreen={'SchoolFreeLessons'} />
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        <View style={styles.ML} />
        {homeFreeLessons.map((lesson) => {
          return (<HomeFreeLessons
            key={lesson.lessonId}
            thumbnailSource={{ uri: lesson.thumbnail }}
            title={lesson.title}
            duration={lesson.duration}
            gameType={lesson.gameType}
            audience={lesson.audience}
            lesson={() => navigation.navigate('SchoolLessonPlayer', {
              title: lesson.title,
              description: lesson.description,
              videoURL: 'aE4E-6HSKk4',
            })}
          />
          )
        })}
      </ScrollView></>
  }

  const BannerHome = () => {
    return <View style={{
      marginHorizontal: 18,
      marginTop: 24,
    }}>
      <PromotionalCard data={homeBanners} onPress={() => Alert.alert('To be discuss')} />
    </View>
  }

  const components = {
    'livestream': {
      component: <LiveStream />,
    },
    'feeds': {
      component: <LiveStream />,
    },
    'quiz': {
      component: <QuizHome />,
    },
    'courses': {
      component: <CourseHome />,
    },
    'freelesson': {
      component: <FreeLessonHome />,
    },
    'banner': {
      component: <BannerHome />,
    },
  }

  const renderItem = ({ item }) => {
    return (
      <>
        {components[item] && components[item].component}
      </>
    )
  }

  return (
    <View style={styles.Container}>
      {isLoading ? <LoadProgress visible={true} />
        : <>
          <CustomSvg.Svg height='160' width='100%' style={styles.BackgroundImage}>
            <CustomSvg.Ellipse cx='50%' cy='70' rx='70%' ry='110' fill={colors.palette.blue04} />
          </CustomSvg.Svg>

          <ScreenHeader avatarImage={authDetails.avatarImage} />
          {isFocused ? <StatusBar barStyle={'light-content'} /> : null}
          <CardView
            style={[
              styles.Card,
              {
                height: tinyCarousel.height,
                marginTop: tinyCarousel.marginTop,
                width: tinyCarousel.width,
                backgroundColor: colors.palette.white,
                shadowColor: colors.palette.shadowColor,
              },
            ]}
          >
            {
              <Carousel
                width={tinyCarousel.width}
                itemWidth={tinyCarousel.width}
                data={tinyCarouselData}
                renderItem={renderTinyItem}
                renderPagination={renderTinyPagination}
              />
            }
          </CardView>
          <FlatList
            ref={flatListRef}
            // contentContainerStyle={styles.ListContentContainer}
            keyExtractor={(item) => item}
            data={homeOrder}
            renderItem={renderItem}
            // onScrollToTop={flatListRef}
          />
        </>
      }
    </View>
  )
})
