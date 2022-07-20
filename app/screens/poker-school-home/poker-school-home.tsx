import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, FlatList, NativeModules, RefreshControl, ScrollView, StatusBar, Text, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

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
  CustomImage,
  CustomTouchableOpacity,
  HeaderSchoolLearningButton, AudioPlayerComponent, HeaderAddCashButton, IconHeader,
} from '@components'
import {
  DATE_FORMAT,
  images,
  transformDateTime,
  deeplinkNavigate,
  randomNumberGenerator,
  trackEventCleverTap, AudioPlayer, Device, CustomSvg, trackScreenView, initBranch, Storage,
} from '@utils'
import { DialogStatus, SchoolItemType, SchoolQuizVideoFinalStatus } from '@constants'
import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'

import ReminderAlreadySet from './assets/reminder-already-set.svg'
import ReminderError from './assets/reminder-error.svg'
import ReminderSuccess from './assets/reminder-success.svg'

import { styles } from './poker-school-home.styles'
import { UpdateUsernameTileView } from '../lobby-home/components/update-username-tile-view/update-username-tile-view'
import { Sentry } from '@services'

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
  const branchUnsubscribe = useRef(null)
  StatusBar.setBarStyle('dark-content', false)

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
    // homeScreenBannersHeader,
    // homeScreenFeedsHeader
  } = store.PokerSchoolStore.Home
  const { userQuizzesResponses } = store.PokerSchoolStore.Quiz
  const { avatarImage, userNickname = '' } = store.AuthStore
  const { specialThemeAnthemConfig } = store.AppStaticConfigStore
  const { isUsernameChangeAllowed } = store.UserStore

  const tinyCarouselData = store?.AppConfigStore?.tinyCarouselNew || []

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      const params = ['username_status', 'personal_info']
      await store.UserStore.getProfileDetails("Home", params)
      await store.PokerSchoolStore.fetchUserProgress()
      await store.PokerSchoolStore.fetchLastSeenCoursesComponent()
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
    await store.PokerSchoolStore.Home.fetchSchoolHomeScreen(screenId)
    await store.AppConfigStore.fetchAppConfig()
    await store.AppStaticConfigStore.fetchAppStaticConfig()
    setRefreshing(false)
  }

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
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

  useEffect(() => {
    (async () => {
      store.AppStateStore.updateAppSessionCount()
      store.AppBannersStore.fetchAppBanners()
      store.AppStaticConfigStore.fetchAppStaticConfig()
      store.AuthStore.setAutoOpenTrueCallerModal(false)

      trackScreenView("Home")
      branchUnsubscribe.current = await initBranch(navigation, store)

      const iosNotification = await Storage.load('IOS_NOTIFICATION', false)

      if (Device.isAndroid) {
        NativeModules.CTNotification.readOnceAsync(data => {
          if (data?.data) {
            try {
              const item = JSON.parse(data.data)
              deeplinkNavigate(navigation, item, store)
            } catch (err) {
              Sentry.log(`CTNotification Error - ${JSON.stringify(err)}`)
            }
          }
        })
      }

      if (iosNotification) {
        deeplinkNavigate(navigation, iosNotification, store)
        Storage.remove('IOS_NOTIFICATION', false)
      }

      if (store.AppStateStore.showHowToPlayPokerModal) {
        navigation.navigate('HowToPlayPokerModal', 'AUTO_OPEN')
      }

    })()
    return () => {
      branchUnsubscribe.current && branchUnsubscribe.current()
    }
  }, [])

  // TODO: uncomment next lines for fetching the badge data
  // useEffect(() => {
  //   if (isFocused) {
  //     store.PokerSchoolStore.Badge.fetchHeaderBadge('badgeStatus')
  //   }
  // }, [isFocused])
  //
  // useEffect(() => {
  //   (async () => { store.PokerSchoolStore.Badge.fetchUserBadgeInfo() })()
  // }, [])

  const navigateTo = (data) => {
    deeplinkNavigate(navigation, data, store)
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
          style={styles.ScrollView}
        >
          {
            homeScreenCourses.map((course) =>
              <PokerSchoolHomeCourseCard title={course.name}
                  thumbnailSource={course.thumbnail}
                  videoCount={course.videoCount}
                  quizCount={course.quizCount}
                  proficiency={course.type}
                  onPress={() => onPressHomeCourse(course)}
                  key={course.courseId}
                />
            )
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
      case 'userNameUpdateTile':
        if (isUsernameChangeAllowed && userNickname) {
          return (
              <UpdateUsernameTileView/>
          )
        }
        return null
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
                <CustomTouchableOpacity
                  onPress={() => {
                    trackEventCleverTap(`Clicked_${item.buttonText}`, store.AuthStore)
                    navigateTo(item)
                  }}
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
                </CustomTouchableOpacity>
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
        showBalance addChipsButtonStyle={styles.AddCashButtonFree} amountTextStyle={null}
        addPracticeChips={() => navigation.navigate('Cashier')}
      />
    </View>
  )

  const getCenterComponent = () => {
    if (specialThemeAnthemConfig?.enabled) {
      return (<AudioPlayerComponent audio={translate('mediaPlayer.audio')} isMainPlayer={true} />)
    } else {
      return (<></>)
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        centerComponent={getCenterComponent()}
        avatarImage={avatarImage}
        containerStyle={styles.HeaderContainer}
        showUsername={!specialThemeAnthemConfig?.enabled}
        leftContainerStyle={specialThemeAnthemConfig?.enabled ? styles.LeftContainerSmall : styles.LeftContainerLarge}
        barStyle={'dark-content'}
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
                <CustomTouchableOpacity onPress={() => setModalStatus(null)}
                  style={styles.ButtonContainer}>
                  <Text style={styles.ButtonText}>{translate(`pokerSchoolStatic.okay`)}</Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </SwipeModal>
    </View>
  )
})
