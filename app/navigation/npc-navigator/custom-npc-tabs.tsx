import { CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { tabs } from './npc-navigator'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './custom-npc-tab.styles'

const CustomNpcTabs = ({ onTabPress }: { onTabPress: (index: number) => void }) => {
  const store = useStores()
  const { activeTab } = store.NPCStore
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const tabList = tabs()

  return (
    <CustomView style={styles.CustomTabBarContainer}>
      {tabList.map(({ name }, index) => (
        <CustomTouchableOpacity
          key={name}
          onPress={() => {
            onTabPress(index)
            trackEventCleverTap(TRACK_EVENTS.NPC_TABS_CLICKED, store.AuthStore, { screenName: name })
          }}
          style={[styles.TabItem, activeTab === name && styles.TabItemActive]}
        >
          <CustomText style={[styles.TabText, activeTab === name && styles.TabTextActive]}>{name}</CustomText>
        </CustomTouchableOpacity>
      ))}
    </CustomView>
  )
}

export default CustomNpcTabs
