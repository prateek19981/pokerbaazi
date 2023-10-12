export const missionsConfig = {
  faq: [
    {
      id: 1,
      title: 'What is Mission Marathon?',
      content: 'Mission Marathon is a series of easy daily challenges for you to earn exciting cash bonuses on successful completion.',
    },
    {
      id: 2,
      title: 'How do I participate in Mission Marathon?',
      content: 'Missions are automatically assigned based on the player’s journey. If a mission is assigned to you, you are auto-enrolled for Mission Marathon. All you have to do is, complete the challenges in the assigned time period to earn the bonuses.',
    },
    {
      id: 3,
      title: 'What are the benefits of completing these missions?',
      content: 'You earn exciting rewards in the form of cash bonuses which can be used to play on the real cash game tables. For specific missions, you may also earn Real Cash Chips (RCC) which are instantly withdrawable. All rewards are mentioned in the Mission Marathon section along with their missions.',
    },
    {
      id: 4,
      title: 'Do I need to claim the reward after completing the mission?',
      content: 'No, you don’t need to claim any reward. It will be auto-credited in your wallet once you successfully complete the mission.',
    },
    {
      id: 5,
      title: 'When will the reward be credited to my wallet?',
      content: 'The reward will be auto-credited to your wallet instantly once you successfully complete the mission.',
    },
    {
      id: 6,
      title: 'Is there any time period to complete the mission?',
      content: 'Yes, for every mission there is a specific time duration. To earn the reward, you need to complete the mission in that specific time period.',
    },
    {
      id: 7,
      title: 'Can I check my progress for each mission?',
      content: 'Yes, you can easily check your progress on the mission dashboard which can be accessed from the main menu of the app. Progress for missions involving playing hands is also shown on the game table.',
    },
    {
      id: 8,
      title: 'Can I claim multiple rewards after completing multiple missions?',
      content: 'Yes, you can complete multiple missions to claim multiple rewards. All you have to do is successfully complete the mission within the given time duration.',
    }
  ],
  homeScreenBanner: {
    homeBannerOrder: 3.1,
    showBannerOnHome: false,
    showBannerOnCashier: false,
    key: 'MISSIONS_HOME_BANNER',
  },
  mSiteRedirectionParams: {
    redirectionType: 'WEBLINK',
    redirectionParams: {
      redirectionUrl: 'https://staticwebtest.alphabetabox.com/missionmarathon',
      browserRedirection: 'internal',
      extraParams: {
        showHeader: false
      },
    },
  },
  missionsEnabled: false
}
