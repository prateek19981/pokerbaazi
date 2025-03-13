import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useState } from 'react'
import Collapsible from 'react-native-collapsible'
import ListItem from './list-item.tsx'
import { makeStyles } from './nps-leaderboard-list.styles'
interface INpsLeaderboardList {
  sectionTitle: string
  sectionDesc: string
}
export const NpsLeaderboardList: React.FC<INpsLeaderboardList> = observer((props: INpsLeaderboardList) => {
  const { sectionTitle, sectionDesc } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { npsPostStaticDetails }: { npsPostStaticDetails: any } = store.NPSStore
  const data = npsPostStaticDetails?.offlineLeaderboardUsers || []
  const firstThreeElements = data?.slice(0, 3)
  const otherElements = data?.slice(3, data.length)
  const [isCollapsed, setIsCollapsed] = useState(true)

  const toggleCollapse = (): void => {
    setIsCollapsed(!isCollapsed)
  }

  if (!data.length) return

  return (
    <CustomView style={styles.Container}>
      <CustomImage style={styles.TopRightBg} source={getImage('image_nps_lb_top_bg')} />
      <CustomText style={styles.TitleStyle}>{sectionTitle}</CustomText>
      <CustomText style={styles.SubTitleStyle}>{sectionDesc}</CustomText>
      <CustomView style={styles.ListContainer}>
        <CustomView style={styles.HeaderRow}>
          <CustomText style={[styles.RankTitleStyle, styles.HeaderTitle]}>Rank</CustomText>
          <CustomText style={[styles.UserNameTitleStyle, styles.HeaderTitle]}>Player</CustomText>
          <CustomText style={[styles.PointTitleStyle, styles.HeaderTitle]}>Points</CustomText>
        </CustomView>

        <CustomView style={styles.ListInnerContainer}>
          {firstThreeElements.map((item, index) => (
            <ListItem
              key={index}
              rank={item.rank}
              username={item.username}
              location={item.state}
              points={item.points}
              img={item.img}
              activeAvatar={item.activeAvatar}
              avatarExternalImage={item.avatarExternalImage}
              finalTable={item.finalTable}
            />
          ))}

          <Collapsible collapsed={isCollapsed}>
            {otherElements.map((item, index) => (
              <ListItem
                key={index}
                rank={item.rank}
                username={item.username}
                location={item.state}
                points={item.points}
                img={item.img}
                activeAvatar={item.activeAvatar}
                avatarExternalImage={item.avatarExternalImage}
                finalTable={item.finalTable}
              />
            ))}
          </Collapsible>

          {!!otherElements.length && (
            <CustomButton
              onPress={toggleCollapse}
              title={isCollapsed ? 'View More' : 'View Less'}
              type="solid"
              style={styles.ViewButton}
              titleStyle={styles.ViewButtonText}
            />
          )}
        </CustomView>
      </CustomView>
    </CustomView>
  )
})
