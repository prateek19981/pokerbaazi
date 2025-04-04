import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { palette } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const SHIMMER_COLORS = [palette.black2A2A, palette.black1718, palette.black2A2A]

export const styles = StyleSheet.create({
  ShimmerPlaceholderContainer: {
    backgroundColor: palette.black0F,
    alignItems: 'center'
  } as ViewStyle,

  ShimmerPlaceholderFullBanner: {
    height: 278 * WIDTH_SCALE,
    width: Device.screenWidth,
    borderRadius: 16
  } as ViewStyle,

  MarginBottom24: {
    marginBottom: 24
  } as ViewStyle,
  MarginBottom16: {
    marginBottom: 16
  } as ViewStyle,
  ShimmerContainer: {
    alignSelf: 'flex-start',
    width: Device.screenWidth,
    paddingHorizontal: 16
  },

  ShimmerTitleHalf: {
    height: 24 * WIDTH_SCALE,
    width: 158 * WIDTH_SCALE,
    borderRadius: 4
  },

  ShimmerTitle: {
    height: 32 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 4
  },

  ShimmerBlocks: {
    height: 104 * WIDTH_SCALE,
    width: 158 * WIDTH_SCALE,
    borderRadius: 12
  },
  ShimmerGrid: {
    width: Device.windowWidth,
    flexDirection: 'row',
    rowGap: 12,
    columnGap: 12,
    flexWrap: 'wrap',
    paddingHorizontal: 16
  },
  ShimmerFooterBanner: {
    height: 116 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 16
  } as ViewStyle
})

export const listingGroupLoaderStyles = StyleSheet.create({
  Header: {
    position: 'absolute',
    zIndex: 20,
    top: 0,
    backgroundColor: palette.transparent
  },
  ShimmerPlaceholderContainer: {
    backgroundColor: palette.black0F,
    alignItems: 'center'
  } as ViewStyle,

  ShimmerPlaceholderFullBanner: {
    height: 278 * WIDTH_SCALE,
    width: Device.screenWidth,
    borderRadius: 16
  } as ViewStyle,

  MarginBottom22: {
    marginBottom: 22
  } as ViewStyle,
  MarginBottom28: {
    marginBottom: 28
  } as ViewStyle,
  MarginBottom24: {
    marginBottom: 24
  } as ViewStyle,
  MarginBottom8: {
    marginBottom: 8
  } as ViewStyle,
  MarginBottom4: {
    marginBottom: 4
  } as ViewStyle,
  MarginBottom16: {
    marginBottom: 16
  } as ViewStyle,

  ShimmerContainer: {
    alignSelf: 'flex-start',
    width: Device.screenWidth,
    paddingHorizontal: 16 * WIDTH_SCALE
  },
  ShimmerContainerRowBetween: {
    alignSelf: 'flex-start',
    width: Device.screenWidth,
    paddingHorizontal: 16 * WIDTH_SCALE,
    justifyContent: 'space-between',
    flexDirection: 'row'
  },
  ShimmerRow: {
    flexDirection: 'row'
  },
  Gap8: {
    gap: 8
  },
  Gap4: {
    gap: 4
  },
  Gap16: {
    gap: 16
  },

  ShimmerTitleBlock1: {
    height: 28 * WIDTH_SCALE,
    width: 210 * WIDTH_SCALE,
    borderRadius: 4
  },
  ShimmerTitleBlock2: {
    height: 16 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE,
    borderRadius: 4
  },
  ShimmerTitleBlock3: {
    height: 12 * WIDTH_SCALE,
    width: 176 * WIDTH_SCALE,
    borderRadius: 4
  },
  ShimmerTitleBlock4: {
    height: 24 * WIDTH_SCALE,
    width: 76 * WIDTH_SCALE,
    borderRadius: 4
  },
  ShimmerTitleBlock5: {
    height: 34 * WIDTH_SCALE,
    width: 360 * WIDTH_SCALE
  },
  ShimmerTitleBlock6: {
    height: 32 * WIDTH_SCALE,
    width: 120 * WIDTH_SCALE,
    borderRadius: 8
  },
  ShimmerTitleBlock7: {
    height: 276 * WIDTH_SCALE,
    width: 156 * WIDTH_SCALE,
    borderRadius: 12
  },
  ShimmerTitleBlock8: {
    height: 24 * WIDTH_SCALE,
    width: 24 * WIDTH_SCALE,
    borderRadius: 8
  },

  ShimmerTitle: {
    height: 32 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 4
  },

  ShimmerBlocks: {
    height: 104 * WIDTH_SCALE,
    width: 158 * WIDTH_SCALE,
    borderRadius: 12
  },
  ShimmerGrid: {
    width: Device.windowWidth,
    flexDirection: 'row',
    rowGap: 16,
    columnGap: 16,
    flexWrap: 'wrap',
    paddingHorizontal: 16
  },
  ShimmerFooterBanner: {
    height: 116 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 16
  } as ViewStyle
})

export const listingLoaderStyles = StyleSheet.create({
  ShimmerPlaceholderContainer: {
    backgroundColor: palette.black0F,
    alignItems: 'center'
  } as ViewStyle,

  ShimmerBlock1: {
    height: 88 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE,
    borderRadius: 16
  } as ViewStyle,
  ShimmerBlock2: {
    height: 162 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE,
    borderRadius: 16
  } as ViewStyle,
  ShimmerBlock3: {
    height: 16 * WIDTH_SCALE,
    width: 200 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerBlock4: {
    height: 16 * WIDTH_SCALE,
    width: 36 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerBlock5: {
    height: 12 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,
  ShimmerBlock6: {
    height: 12 * WIDTH_SCALE,
    width: 250 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerLine: {
    height: 1 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE
  } as ViewStyle,
  MarginBottom64: {
    marginBottom: 64
  } as ViewStyle,
  MarginBottom24: {
    marginBottom: 24
  } as ViewStyle,
  MarginBottom16: {
    marginBottom: 16
  } as ViewStyle,
  MarginBottom12: {
    marginBottom: 12
  } as ViewStyle,
  ShimmerContainer: {
    alignSelf: 'flex-start',
    width: Device.screenWidth,
    paddingHorizontal: 16 * WIDTH_SCALE
  },
  ShimmerContainerRow: {
    width: Device.screenWidth,
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 16 * WIDTH_SCALE
  },

  ShimmerTitleHalf: {
    height: 24 * WIDTH_SCALE,
    width: 158 * WIDTH_SCALE,
    borderRadius: 4
  },

  ShimmerTitle: {
    height: 32 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 4
  },

  ShimmerBlocks: {
    height: 104 * WIDTH_SCALE,
    width: 158 * WIDTH_SCALE,
    borderRadius: 12
  }
})

export const listLoaderHorizontalStyles = StyleSheet.create({
  ShimmerPlaceholderContainer: {
    backgroundColor: palette.black0F,
    alignItems: 'center'
  } as ViewStyle,

  ShimmerPlaceholderContainer2: { flexDirection: 'row', gap: 12, paddingLeft: 16, alignSelf: 'flex-start' },

  ShimmerBlock1: {
    height: 126 * WIDTH_SCALE,
    width: 224 * WIDTH_SCALE,
    borderRadius: 12
  } as ViewStyle,
  ShimmerBlock2: {
    height: 16 * WIDTH_SCALE,
    width: 180 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,
  ShimmerBlock3: {
    height: 12 * WIDTH_SCALE,
    width: 42 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerLine: {
    height: 1 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE
  } as ViewStyle,

  MarginBottom8: {
    marginBottom: 8
  } as ViewStyle,
  MarginBottom4: {
    marginBottom: 4
  } as ViewStyle,
  MarginBottom24: {
    marginBottom: 24
  } as ViewStyle,
  MarginBottom16: {
    marginBottom: 16
  } as ViewStyle,
  MarginBottom12: {
    marginBottom: 12
  } as ViewStyle,
  ShimmerContainer: {
    alignSelf: 'flex-start',
    width: Device.screenWidth,
    paddingHorizontal: 16 * WIDTH_SCALE
  },
  ShimmerContainerRow: {
    width: Device.screenWidth,
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 16 * WIDTH_SCALE
  }
})
