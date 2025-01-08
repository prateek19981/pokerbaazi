import { LIST_SECTIONS } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import React, { memo, useRef } from 'react'
import { StyleProp } from 'react-native'
import { UserListHeader } from './list-header'
import { ListItem } from './list-item'
import { PoyLeaderboardUserData } from './user-list.props.ts'
import { WinnersDefault } from './winners-default'

interface RenderItemProps {
  currentRouteName?: string
  item: PoyLeaderboardUserData
  currentUsername: string
  currentUserState: string
  calledFromPoyHomeScreen?: boolean
  isModal?: boolean
  styles: StyleProp<any>
}

export const RenderItem: React.FunctionComponent<RenderItemProps> = memo((props) => {
  const { item, currentUsername, currentUserState, calledFromPoyHomeScreen, isModal, styles, currentRouteName} = props
  const isCurrentUser = item?.username === currentUsername
  const userLocation = isCurrentUser ? currentUserState : ''

  const navigation = useNavigation()
  const store = useStores()

  const onPressHandler = useRef((userId, username) => {
    navigation.navigate('DrawerMyCareer', { userId: userId, userName: username, from: currentRouteName, goBackRoute: currentRouteName})
  }).current

  const { updateIsListInfoModal2Open } = store.PoyLeaderboardStore

  const setIsTiedInfoModalOpen = useRef(() => {
    updateIsListInfoModal2Open(true)
  }).current

  switch (item.section) {
    case LIST_SECTIONS.HEADER:
      return <UserListHeader styles={styles} />

    case LIST_SECTIONS.RANK:
      return <WinnersDefault calledFromPoyHomeScreen={calledFromPoyHomeScreen} isModal={isModal} onPressHandler={onPressHandler} />

    case LIST_SECTIONS.ITEM:
      return (
        <ListItem
          styles={styles}
          username={item.username}
          points={item.points}
          prize={String(item.prize || '0')?.split(' ')[0]}
          rank={item.rank}
          userId={item.userId}
          isCurrentUser={isCurrentUser}
          location={item.location || userLocation}
          rankJump={item.rankJump}
          scoreJump={item.scoreJump}
          setIsTiedInfoModalOpen={setIsTiedInfoModalOpen}
          onPressHandler={onPressHandler}
        />
      )

    default:
      return null
  }
})
