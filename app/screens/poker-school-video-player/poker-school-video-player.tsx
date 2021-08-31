import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { TouchableOpacity, View, Text, ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { CustomImage, ScreenHeader, SwipeModal, CustomYoutubeIframe } from '@components'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import { Quiz } from '../../poker-school/components'
import { LessonCard } from '../../poker-school/components/lesson-card/lesson-card'
import { useStores } from '@models'
import { styles } from './poker-school-video-player.style'

export interface PokerSchoolVideoProps {
  route: {
    params: {
      id: string,
      title: string,
      description: string,
      videoURL: string,
      list: any[]
    }
  }
}

export const PokerSchoolVideoPlayer: FunctionComponent<PokerSchoolVideoProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const store = useStores()
  const { id, title, description, videoURL, list } = route?.params || {}
  const [showMoreButton, setShowMoreButton] = useState(false)
  const [textShown, setTextShown] = useState(false) // To show ur remaining Text
  const [numLines, setNumLines] = useState(undefined)
  const toggleTextShown = () => {
    setTextShown(!textShown)
  }

  const [isVisible, setIsVisible] = useState(false)
  const [playing, setPlaying] = useState(false)
  const {
    nextItem,
    getNextItemFromActiveList,
    activeList,
    updateActiveVideoList,
  } = store.PokerSchoolStore.Courses

  const togglePlaying = useCallback(() => {
    setPlaying((prev) => !prev)
  }, [])

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  const onHideModalHandler = () => {
    setIsVisible(false)
  }

  const onShowModalHandler = () => {
    setIsVisible(true)
  }

  const onPress = (item) => {
    return (navigation.navigate('PokerSchoolVideoPlayer', {
      id: item.id,
      title: item.title,
      description: item.description,
      videoURL: item.videoURL,
      list: activeList,
    })
    ,
    onHideModalHandler())
  }

  const onStateChange = useCallback((state) => {
    if (state === 'ended') {
      setPlaying(false)
      navigation.goBack() // Thanks screen
    }
  }, [])

  const onTextLayout = useCallback(
    (e) => {
      if (e.nativeEvent.lines.length > 3 && !textShown) {
        setShowMoreButton(true)
        setNumLines(3)
      }
    },
    [textShown],
  )

  useEffect(() => {
    getNextItemFromActiveList(id)

  })

  useEffect(() => {
    updateActiveVideoList(list)
  })

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={'Video'}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white} />
      <View style={styles.FX}>
        <View style={{ backgroundColor: colors.palette.black00 }}>
          <CustomYoutubeIframe
            height={Device.horizontalScale(211)}
            play={playing}
            videoId={videoURL}
            volume={10}
            onChangeState={onStateChange}
          />
        </View>

        <ScrollView style={styles.Scroll}>
          <Text numberOfLines={3}
            // lineBreakMode={'tail'}
            style={styles.Title}>{title}</Text>
          <Text style={styles.DescriptionHeading}>DESCRIPTION</Text>
          <Text onTextLayout={onTextLayout}
            numberOfLines={numLines}
            style={styles.Description}
            ellipsizeMode='tail'>
            {description}
          </Text>

          {showMoreButton ? (
            <Text onPress={toggleTextShown} style={styles.ReadMore}>
              {textShown ? 'Read Less' : 'Read More'}
            </Text>
          ) : null}

          <Text style={styles.PostVideoHeader}>
            Post Video Quiz
          </Text>
          <Quiz title={'Quiz Title Nullam leo massa, Nullam Title Nullam leo ...'}
            question={'8'}
            time={9}
            quizStatus={'Start now'} />
          {/* {promotionalData.length ? <View style={{ */}
          {/*  marginTop: 24, */}
          {/* }}> */}
          {/*  <PromotionalCard data={promotionalData} /> */}
          {/* </View> : null} */}

        </ScrollView>

      </View>

      {/* <BottomListModal */}
      {/*  list={list} */}
      {/*  visible={isVisible} */}
      {/*  onHideModal={onHideModalHandler} */}
      {/*  // nextScreen={nextButtonHandler} */}
      {/* /> */}
      {/* <BottomTile */}
      {/*  item={nextItem} */}
      {/*  onPress={onShowModalHandler} */}
      {/* /> */}

      {nextItem && <TouchableOpacity style={styles.StickyBottom} activeOpacity={0.6} onPress={onShowModalHandler}>
        <CustomImage source={require('../poker-school-home/assets/placeholder.png')}
          style={{ height: 70, width: 70 }} />
        <View style={{ paddingHorizontal: 18 }}>
          <Text numberOfLines={2} style={{ fontSize: 10, lineHeight: 12 }}>
            Next: {nextItem.title}
          </Text>
          <Text>
            Title2
          </Text>
        </View>
        <View>

        </View>
        <Icon name={'table-arrow-down'} style={{ marginRight: 20 }} />
      </TouchableOpacity>}
      <SwipeModal
        isVisible={isVisible}
        onBackdropPress={onHideModalHandler}
        slideDirection={'bottom'}
        onModalHide={onHideModalHandler}
        animationOffset={-500}
        showHeader={true}
        modalStyle={{ bottom: 0 }}
        backdropColor={colors.palette.transparent}
        containerStyle={{ justifyContent: 'flex-end', bottom: 0 }}
        contentContainerStyle={styles.PlaylistModal}
      >
        <ScrollView>

          {activeList && activeList.map((item, index) => {
            return (
              <LessonCard source={{ uri: item.thumbnail }}
                lessonTitle={item.title}
                lessonNumber={item.audience}
                duration={item.duration}
                key={index}
                onPress={() => onPress(item)}
              />)
          })}
        </ScrollView>

      </SwipeModal>
    </View>

  )
})
