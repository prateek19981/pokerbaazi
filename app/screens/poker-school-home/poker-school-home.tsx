import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, BackHandler, FlatList, RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { config } from '@config'

import {
  GenericErrorLottie,
  HeaderSection,
  LoadProgress,
  PokerSchoolFeedsCard,
  PokerSchoolHomeCourseCard,
  PokerSchoolHomeFreeLessons,
  PokerSchoolPromotionalCard,
  PokerSchoolQuizCard,
  ScreenHeader,
  SwipeModal,
  CustomImage, HeaderAddCashButton,
} from '@components'
import {
  DATE_FORMAT,
  images,
  transformDateTime,
  deeplinkNavigate,
  randomNumberGenerator,
  trackEventCleverTap,
} from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-school-home.styles'
import { translate } from '@translate'

import ReminderAlreadySet from './assets/reminder-already-set.svg'
import ReminderError from './assets/reminder-error.svg'
import ReminderSuccess from './assets/reminder-success.svg'
import { DialogStatus, SchoolItemType, SchoolQuizVideoFinalStatus } from '@constants'

export interface SchoolHomeProps {}

const screenId = 'SchoolHome'

export const PokerSchoolHome: FunctionComponent<SchoolHomeProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const flatListRef = React.useRef(null)
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [modalStatus, setModalStatus] = useState(null)
  const randomNumberRef = useRef(randomNumberGenerator())

  const {
    homeScreenOrder,
    homeScreenLiveStream,
    homeScreenCourses,
    homeScreenFreeLessons,
    homeScreenQuizzes,
    homeScreenBanners,
    homeScreenLiveStreamHeader,
    homeScreenCoursesHeader,
    homeScreenFreeLessonsHeader,
    homeScreenQuizzesHeader,
    homeScreenBannersHeader,
    homeScreenFeedsHeader
  } = store.PokerSchoolStore.Home
  const { userQuizzesResponses } = store.PokerSchoolStore.Quiz
  const { avatarImage } = store.AuthStore

  const tinyCarouselData = store?.AppConfigStore?.tinyCarouselNew || []

  useEffect(() => {
    if (store.isAppMinimized) {
      (async () => {
        await store.PokerSchoolStore.postUserSchoolBulkProgress()
        await store.PokerSchoolStore.postUserLastSeenCoursesVideoBulkData()
      })()
    }
  }, [store.isAppMinimized])

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        store.PokerSchoolStore.postUserSchoolBulkProgress()
        store.PokerSchoolStore.postUserLastSeenCoursesVideoBulkData()
        BackHandler.exitApp()
        return true
      }

      BackHandler.addEventListener('hardwareBackPress', onBackPress)

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress)
    }, [])
  )

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.fetchUserProgress()
      await store.PokerSchoolStore.Home.fetchSchoolHomeScreen(screenId)
      setIsLoading(false)
    })()
  }, [])

  useEffect(() => {
    if (isFocused) {
      store.PokerSchoolStore.Courses.resetLearningList()
      store.PokerSchoolStore.Courses.resetCourseFilters()
      store.PokerSchoolStore.Courses.resetCurrentCourseId()
      store.CashierStore.getCashierData('balance-home', false, false)
    }
  }, [isFocused])

  const onRefresh = async () => {
    setRefreshing(true)
    await store.PokerSchoolStore.fetchUserProgress()
    await store.PokerSchoolStore.Home.fetchSchoolHomeScreen(screenId)
    setRefreshing(false)
  }

  useEffect(() => {
    return navigation.addListener('tabPress', () => homeScreenOrder.length && flatListRef.current?.scrollToIndex({ index: 0 }))
  }, [navigation])

  const quizNavigationHandler = (quizId, quizList) => {
    store.PokerSchoolStore.Courses.updateActiveList(quizList, 'freeQuiz')
    const routeParams = { goBackRoute: 'PokerSchoolHome', quizId }
    if (userQuizzesResponses[quizId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
      navigation.navigate('PokerSchoolScores', routeParams)
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', routeParams)
    }
  }

  const navigateTo = (data) => {
    deeplinkNavigate(navigation, data, store.AuthStore.isLoggedIn)
  }

  const onPressHomeCourse = (course) => navigation.navigate('PokerSchoolIndividualCourse', { courseId: course.courseId })

  const onPressFreeLesson = (lessonId, lessonList) => {
    store.PokerSchoolStore.Courses.updateActiveList(lessonList)
    navigation.navigate('PokerSchoolVideoPlayer', { goBackRoute: 'PokerSchoolHome', id: lessonId })
  }

  const LiveStream = useCallback((props) => {
    const { setShowModal } = props

    return (
      <>
        {
          homeScreenLiveStream.map((liveStream, index) =>
            liveStream.isActive &&
            <PokerSchoolFeedsCard
              containerStyle={homeScreenLiveStream.length === index + 1 ? null : styles.FeedsCard}
              setShowModal={setShowModal}
              streamId={liveStream.streamId}
              key={liveStream.streamId}
              title={homeScreenLiveStreamHeader}
              tags={liveStream.tags}
              videoURL={liveStream.videoId}
              broadcastDate={liveStream.dateTime}
              broadcastTime={liveStream.dateTime}
              thumbnailSource={liveStream.thumbnail} />,
          )
        }
      </>
    )
  }, [homeScreenLiveStream])

  const QuizHome = useCallback(() => {
    return (
      <>
        <HeaderSection title={homeScreenQuizzesHeader} navigationScreen={'PokerSchoolFreeQuizzes'} />
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.ScrollView}>
          {
            homeScreenQuizzes.map((quizzes) =>
              <PokerSchoolQuizCard title={quizzes.quizTitle}
                question={quizzes.questionCount}
                quizStatus={store.PokerSchoolStore.Quiz.getQuizStatus(quizzes.quizId)}
                key={quizzes.quizId}
                containerStyle={styles.QuizTile}
                onPress={() => quizNavigationHandler(quizzes.quizId, homeScreenQuizzes)}
              />,
            )
          }
        </ScrollView>
      </>
    )
  }, [homeScreenQuizzes, userQuizzesResponses])

  const CourseHome = useCallback(() => {
    return (
      <>
        <HeaderSection title={homeScreenCoursesHeader} navigationScreen={'PokerSchoolCourses'} />
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          persistentScrollbar={true}
          focusable={true}
          style={styles.ScrollView}
        >
          {
            homeScreenCourses.map((course) => {
              return <PokerSchoolHomeCourseCard title={course.name}
                  thumbnailSource={course.thumbnail}
                  videoCount={course.videoCount}
                  quizCount={course.quizCount}
                  proficiency={course.type}
                  onPress={() => onPressHomeCourse(course)}
                  key={course.courseId}
                />
            })
          }
        </ScrollView>
      </>
    )
  }, [homeScreenCourses])

  const FreeLessonHome = useCallback(() => {
    return (
      <>
        <HeaderSection title={homeScreenFreeLessonsHeader} navigationScreen={'PokerSchoolFreeLessons'} />
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.ScrollView}>
          {homeScreenFreeLessons.map((lesson) =>
            <PokerSchoolHomeFreeLessons
              key={lesson.lessonId}
              thumbnailSource={lesson.thumbnail}
              title={lesson.title}
              duration={lesson.duration}
              gameType={lesson.gameType.toLowerCase() === 'holdem' ? translate(`pokerSchoolStatic.texasHoldem`) : lesson.gameType}
              audience={lesson.audience}
              lesson={() => onPressFreeLesson(lesson.id, homeScreenFreeLessons)}
            />,
          )}
        </ScrollView>
      </>
    )
  }, [homeScreenFreeLessons])

  const BannerHome = useCallback(() => {
    return (
      <PokerSchoolPromotionalCard containerStyle={styles.PromotionalCard}
        data={homeScreenBanners}
        onPress={() => Alert.alert('To be discuss')} />
    )
  }, [homeScreenBanners])

  const getReminderPopUpIcon = (status) => {
    switch (status) {
      case 'none':
        return <ReminderAlreadySet height={76} width={76} />
      case 'failure':
        return <ReminderError height={76} width={76} />
      case 'requested':
        return <ReminderError height={76} width={76} />
      case 'updated':
        return <ReminderError height={76} width={76} />
      case 'success':
        return <ReminderSuccess height={76} width={76} />
      default:
        return null
    }
  }

  const getReminderPopUpText = (status) => {
    switch (status?.result) {
      case 'none':
        return {
          header: translate(`pokerSchoolStatic.reminderAlreadySet`),
          message: translate(`pokerSchoolStatic.thisReminderHasAlreadyBeenSetFor`)
            .replace('__Time__',
              transformDateTime(status?.broadcastDate, '', DATE_FORMAT.hh_mm_A_DD_MMM_YY),
            ),
        }
      case 'failure':
        return {
          header: translate(`pokerSchoolStatic.reminderNotSet`),
          message: translate(`pokerSchoolStatic.reminderCantBeSetAtThisTime`),
        }
      case 'success':
        return {
          header: translate(`pokerSchoolStatic.reminderSetSuccessfully`),
          message: translate(`pokerSchoolStatic.reminderSetSuccessfullyFor`).replace('__Time__',
            transformDateTime(status?.broadcastDate, '', DATE_FORMAT.hh_mm_A_DD_MMM_YY),
          ),
        }
      case 'updated':
        return {
          header: translate(`pokerSchoolStatic.reminderNotSet`),
          message: translate(`pokerSchoolStatic.reminderCantBeSetDueToCalenderNotFound`),
        }
      case 'requested':
        return {
          header: translate(`pokerSchoolStatic.reminderNotSet`),
          message: translate(`pokerSchoolStatic.reminderCantBeSetDueToUnauthorisedCalender`),
        }
      default:
        return { header: '', message: '' }
    }
  }

  const renderItem = ({ item }) => {
    switch (item) {
      case 'livestream':
        return <LiveStream setShowModal={setModalStatus} />
      case SchoolItemType.QUIZ:
        return <QuizHome />
      case 'courses':
        return <CourseHome />
      case 'freelesson':
        return <FreeLessonHome />
      case 'banner':
        return <BannerHome />
      default:
        return null
    }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      isLottie={false}
      isImage={true}
    />
  )

  const listItemSeparator = () => {
    return <View style={styles.ListItemSeparator}/>
  }

  const listHeaderComponent = useCallback(() => {
    return (
      <ScrollView horizontal={true}>
        <View style={styles.TinyCarouselViewContainer}>
          {
            tinyCarouselData.map((item, index) => {
              return (
                <TouchableOpacity
                  activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                  onPress={() => { trackEventCleverTap(`Clicked_${item.buttonText}`, store.AuthStore.userNickname,
                    store.AuthStore.userId,)
                  navigateTo(item) }}
                  style={styles.TinyCarouselItem}
                  key={index}
                >
                  <View style={styles.TinyCarouselImageContainer}>
                    <CustomImage
                      resizeMode={'cover'}
                      style={styles.TinyCarouselImage}
                      source={{ uri: item.imageUri }}
                    />
                  </View>
                  <Text style={styles.TinyCarouselText}>{item.buttonText}</Text>
                </TouchableOpacity>
              )
            })
          }
        </View>
      </ScrollView>
    )
  }, [])

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton
        showBalance={true}
        addChipsButtonStyle={styles.HeaderAddCashButton}
        amountTextStyle={styles.AmountText}
      />
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        avatarImage={avatarImage}
        titleColor={colors.palette.black}
        barStyle={'dark-content'}
        containerStyle={styles.HeaderContainer}
        centerContainerStyle={styles.HeaderCenterContainer}
      />
      {
        isLoading
          ? <LoadProgress visible={true} />
          : <FlatList
            contentContainerStyle={styles.ListContentContainer}
            ref={flatListRef}
            keyExtractor={(item, index) => `${item}-${index}`}
            data={homeScreenOrder}
            renderItem={renderItem}
            ListEmptyComponent={listEmptyComponent}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            ItemSeparatorComponent={listItemSeparator}
            ListHeaderComponent={listHeaderComponent}
          />
      }
      <SwipeModal
        isVisible={[DialogStatus.NONE, DialogStatus.SUCCESS, DialogStatus.FAILURE, DialogStatus.UPDATED, DialogStatus.REQUESTED].includes(modalStatus?.result)}
        onBackdropPress={() => { setModalStatus(null) }}
        slideDirection={'top'}
        onModalHide={() => { setModalStatus(null) }}
        animationOffset={-500}
        showHeader={false}
        backdropColor={null}
      >
        <View>
          <View style={styles.AlertIconContainer}>
            {getReminderPopUpIcon(modalStatus?.result)}
          </View>
          <View style={styles.AlertInfoContainer}>
            <View style={styles.InfoContainer}>
              <Text style={styles.TitleText}>{getReminderPopUpText(modalStatus).header}</Text>
              <Text style={styles.InfoText}>{getReminderPopUpText(modalStatus).message}</Text>
              <View style={styles.ButtonWrapper}>
                <TouchableOpacity onPress={() => setModalStatus(null)}
                  style={[styles.ButtonContainer, styles.ButtonsBetweenMargin]}>
                  <Text style={styles.ButtonText}>{translate(`pokerSchoolStatic.okay`)}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </SwipeModal>
    </View>
  )
})
