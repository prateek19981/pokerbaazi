import { getImage } from '@assets'
import { CustomScrollView, CustomText, CustomView, ScreenHeader } from '@components'
import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { HeaderSection } from './components/header-section'
import { ToolBlock } from './components/tool-block'
import { styles } from './responsible-gaming-home.styles'
import { TipsSection } from './components/tips-section'
import { SupportBanner } from './components/support-banner/support-banner'
import { LearnPokerBanner } from './components/learn-poker-banner'
import { FaqSection } from './components/faq-section'
import { RESPONSIBLE_TOOLS_OPTIONS } from '@constants'
import { useStores } from '@models'

const ToolSection: React.FC = () => {
  const toolsOptions = RESPONSIBLE_TOOLS_OPTIONS
  return (
    <CustomView style={styles.ToolsContainer}>
      <CustomText style={styles.ToolsText}>Tools for Responsible Gaming</CustomText>
      {toolsOptions.map((item) => (
        <ToolBlock imageName={item.image} name={item.title} detail={item.description} key={item.id} route={item.route} />
      ))}
    </CustomView>
  )
}

export const ResponsibleGamingHome: React.FC = () => {
  const navigation = useNavigation()
  const store = useStores()
  const { baaziCareBannerData, learnPokerBannerData } = store.AppStaticConfigStore.rgConfig
  const onBackButtonPress = (): void => {
    navigation.goBack()
  }
  return (
    <CustomView style={styles.MainContainer}>
      <ScreenHeader onBackButtonPress={onBackButtonPress} />
      <CustomScrollView showsVerticalScrollIndicator={false} bounces={false} overScrollMode="never">
        <HeaderSection
          heading="RESPONSIBLE GAMING"
          description={'Regulate and balance your game with \n self-limits and breaks. '}
          image={getImage('resp_gaming_logo')}
        />
        <ToolSection />
        <TipsSection />
        {baaziCareBannerData.isVisible && <SupportBanner title={baaziCareBannerData.title} subTitle={baaziCareBannerData.subTitle} />}
        {learnPokerBannerData?.isVisible && <LearnPokerBanner title={learnPokerBannerData.title} subTitle={learnPokerBannerData.subTitle} />}
        <FaqSection />
      </CustomScrollView>
    </CustomView>
  )
}
