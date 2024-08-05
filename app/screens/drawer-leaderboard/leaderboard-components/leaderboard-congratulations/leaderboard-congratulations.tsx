import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { ICarouselInstance } from 'react-native-reanimated-carousel/src/types.ts'

import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, IconAvatar, ReanimatedCarousel } from '@components'
import { addCommasToNumber,convertNumberToCommasKLC, Device } from '@utils'
import { getImage } from '@assets'
import { useStores } from '@models'

import { styles } from './leaderboard-congratulations.styles'

const CONGRATULATIONS_CONFIG = {

  '0' : {
    backgroundImage : 'leaderboard_background_4',
    ringImage : 'ring_rank_4',
    customRank: true
  },
  '1' : {
    backgroundImage : 'leaderboard_background_1',
    ringImage : 'ring_rank_1',
  },
  '2' : {
    backgroundImage : 'leaderboard_background_2',
    ringImage : 'ring_rank_2',
  },
  '3' : {
    backgroundImage : 'leaderboard_background_3',
    ringImage : 'ring_rank_3',
  },
}

const LeaderboardCongratulationsFooterItem = ({ value, label, image }) => {

  return (
    <View style={styles.FooterItemContainer}>
      <CustomImage source={image} style={styles.FooterImage} />
      <View style={styles.FooterValueContainer}>
        <CustomFastText style={styles.FooterValue}>{addCommasToNumber(value || 0)}</CustomFastText>
        <CustomFastText style={styles.FooterLabel}>{label}</CustomFastText>
      </View>
    </View>
  )
}

const LeaderboardCongratulationsItem = observer((props: { leaderboardData: ObjectType, onClosePress: FunctionType}) => {

  const store = useStores()

  const { leaderboardData, onClosePress } = props
  const { avatarImage, activeAvatar, avatarExternalImage, userNickname } = store.AuthStore

  const { coins, rank, winnings, blinds, stake } = leaderboardData

  const config = CONGRATULATIONS_CONFIG[rank] || CONGRATULATIONS_CONFIG[0]

  const headerText = useMemo(() => {
    return `${stake || ''}` + (blinds ? `(${blinds?.map((blind: any)=> `${convertNumberToCommasKLC(blind.smallBlind)}/${convertNumberToCommasKLC(blind.bigBlind)}`).join(', ')})` : '')
  }, [stake, blinds])

  return (
    <View style={styles.ModalContainer}>
      <CustomTouchableOpacity style={styles.CloseButton} onPress={onClosePress}>
        <CustomImage source={getImage('cross_white_grey')} style={styles.CloseImage} />
      </CustomTouchableOpacity>
      <CustomImageBackground source={getImage(config.backgroundImage)} style={styles.BackgroundImage} resizeMode={'contain'}>
        <CustomFastText style={styles.BlindsText} numberOfLines={1}>{headerText || ''}</CustomFastText>
        <View style={styles.RingContainer}>
          <CustomImage source={getImage(config.ringImage)} style={styles.RankRingImage} resizeMode={'contain'}/>
          { config.customRank ? <View style={styles.RankTextContainer}><CustomFastText style={styles.RankText} numberOfLines={1}>RANK {rank}</CustomFastText></View> : null }
          <IconAvatar style={styles.AvatarImage} icon={avatarImage} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage} />
          <CustomFastText style={styles.UsernameText} numberOfLines={1}>{userNickname}</CustomFastText>
          {
            winnings
              ? <CustomImage source={getImage('text_congratulations')} style={styles.CongratulationsImage} />
              : <View style={styles.StatusTextContainer}><CustomFastText style={styles.StatusText}>So Close to Cash Out!</CustomFastText></View>
          }
        </View>
        <View style={styles.FooterContainer}>
          <LeaderboardCongratulationsFooterItem value={coins} label={'Coins'} image={getImage('rupee_coin_round_gradient')} />
          <LeaderboardCongratulationsFooterItem value={winnings} label={'Winnings'} image={getImage('notes_three')} />
        </View>
      </CustomImageBackground>
      {!winnings ? (
        <View style={styles.NoteContainer}>
          <CustomImage source={getImage('left_quotes')} style={styles.NoteQuote} />
          <CustomFastText style={styles.NoteText}>Play more and increase your winning chances!</CustomFastText>
        </View>
      ) : null}
    </View>
  )
})

const Pagination = forwardRef(({ data }: { data: any[]}, ref) => {

  const [activeIndex, setActiveIndex] = useState(0)

  useImperativeHandle(ref, () => ({ setActiveIndex }))

  return (
    <View style={styles.PaginationContainer}>
      {data.map((_: any, index: number) => (
        <View key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </View>
  )
})


const LeaderboardCongratulationsComponent = ({ data, onClose }) => {

  const store = useStores()

  const carouselRef = useRef<ICarouselInstance>(null)
  const paginationRef = useRef<any>(null)
  const enableCarousal = data.length > 1

  const onProgressChange = useRef((index: number) => {
    paginationRef.current?.setActiveIndex(index)
  }).current

  const clearWinnings = useRef(() => {
    carouselRef.current?.prev()
    onClose?.()
    store.AppStateStore.clearLeaderboardWinnings()
  }).current

  const renderItem = useRef(({ item }) => {
    return <LeaderboardCongratulationsItem leaderboardData={item} onClosePress={clearWinnings}/>
  }).current

  return (
    <View style={styles.Container}>
      <ReanimatedCarousel
        ref={carouselRef}
        loop={false}
        width={Device.screenWidth}
        autoPlay={false}
        data={data}
        enabled={enableCarousal}
        renderItem={renderItem}
        height={Device.horizontalScreenScale(410)}
        onSnapToItem={onProgressChange}
      />
      {enableCarousal ? <Pagination ref={paginationRef} data={data} /> : null}
    </View>
  )
}

export const LeaderboardCongratulations = observer(() => {

  const store = useStores()
  const [isVisible, setVisible] = useState(false)

  useEffect(() => {
    if(store.AppStateStore.leaderboardWinnings?.length){
      setVisible(true)
    }
  }, [store.AppStateStore.leaderboardWinnings])

  if(isVisible && store.AppStateStore.leaderboardWinnings?.length) {
    return <LeaderboardCongratulationsComponent data={store.AppStateStore.leaderboardWinnings.slice(0, 5)} onClose={()=> setVisible(false)} />
  }

  return null

})
