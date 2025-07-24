import { Device } from '@baazi-games/rn-utils-device'
import { CustomView } from '@components'
import { LIST_SECTIONS, MY_LEADERBOARD_LOADER_COLORS } from '@constants'
import { useStores } from '@models'
import { FlashList } from '@shopify/flash-list'
import { useTheme } from '@theme'
import React, { forwardRef, memo, Ref, useMemo, useRef } from 'react'
import { RenderItem } from './render-item.tsx'
import { makeStyles } from './user-list.styles'
import { UserListProps } from './user-list.props'
import { Loader } from '../loader/loader.tsx'

const UserListComponent = forwardRef((props: UserListProps, ref: Ref<any>) => {
  const { calledFromPoyHomeScreen, isModal, floatView, setFloatView, currentRouteName } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  const { userState } = personalInformation
  const { userList, currentUser } = store.TcocLeaderboardStore

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    const currentIndex = viewableItems.findIndex((item: { item: { rank: number } }) => item.item.rank === currentUser?.rank)

    if (currentIndex > -1 && floatView) {
      setFloatView(false)
    } else if (currentIndex < 0) {
      setFloatView(true)
    }
  }).current

  const listItems = useMemo(() => {
    let data: any[] = []
    if (userList.length) {
      data.push({ section: LIST_SECTIONS.RANK })
      data.push({ section: LIST_SECTIONS.HEADER })
      data.push(...userList.slice(1).map((el) => ({ section: LIST_SECTIONS.ITEM, ...el })))
    }
    if (calledFromPoyHomeScreen) {
      data = data.slice(0, 4)
    }
    return data
  }, [userList])

  return (
    <FlashList
      contentContainerStyle={calledFromPoyHomeScreen ? styles.BgBlue2A : styles.BgBlack}
      drawDistance={3 * Device.screenHeight}
      ListEmptyComponent={() => <Loader colors={MY_LEADERBOARD_LOADER_COLORS} />}
      onViewableItemsChanged={onViewableItemsChanged}
      ref={ref}
      data={listItems}
      getItemType={(item) => item.section}
      renderItem={({ item }) => (
        <RenderItem
          styles={styles}
          item={item}
          currentUsername={currentUser.username || userNickname}
          currentUserState={userState}
          calledFromPoyHomeScreen={calledFromPoyHomeScreen}
          isModal={isModal}
          currentRouteName={currentRouteName}
        />
      )}
      keyExtractor={(item, index) => `${item.username}-${index}`}
      stickyHeaderIndices={[1]}
      initialScrollIndex={0}
      estimatedItemSize={120}
      ItemSeparatorComponent={() => <CustomView style={styles.SeparatorComponent} />}
      ListFooterComponent={() => <CustomView style={styles.SeparatorComponent} />}
    />
  )
})

export const UserList = memo(UserListComponent)
