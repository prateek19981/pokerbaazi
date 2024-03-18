export const myCareerConfig = {
  showWhatAreStats: true,
  whatAreStatsText: "What Are Stats?",
  whatAreStatsLink: "https://www.pokerbaazi.com",
  whatAreStatsLinkTitle: "What Are Stats?",
  headerImageUri: "https://mobile.pokerbaazi.com/config/assets/game-profile/career-header-image.webp",
  uriEn: "https://pb-app-download.sgp1.digitaloceanspaces.com/assets/video/player-stats-en.mp4",
  uriHi: "https://pb-app-download.sgp1.digitaloceanspaces.com/assets/video/player-stats-hi.mp4",
  videoWidthDeviceRatio: 0.95,
  videoAspectRatio: 1.25,
  shotsLogoUri: "https://mobile.pokerbaazi.com/config/assets/game-profile/shots-logo.webp",
  shotsLogoAspectRatio: 4.84,
  gameStatsConfig: {
    defaultPeriod: 7,
    gameStatsFilters: [
      { title: "7 Days", key: "7-days", value: 7, selected: true, desc: '' },
      { title: "30 Days", key: "30-days", value: 30, selected: false, desc: '' },
      { title: "90 Days", key: "90-days", value: 90, selected: false, desc: '' },
      { title: "Lifetime", key: "lifetime", value: 0, selected: false, desc: '' }
    ]
  }
}
