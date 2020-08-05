
export const fadeInOut = (params) => {
  const { current: { progress }, layouts } = params

  return ({
    cardStyle: {
      backgroundColor: 'transparent',
      opacity: progress.interpolate({
        inputRange: [0, 0.5, 0.9, 1],
        outputRange: [0, 0.25, 0.7, 1],
      }),
    },
    overlayStyle: {
      opacity: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 0.5],
        extrapolate: 'clamp',
      }),
    },
  })
}

export const fadeInOutBottom = (params) => {
  const { current: { progress }, layouts } = params
  const { height } = layouts.screen

  return ({
    cardStyle: {
      backgroundColor: 'transparent',
      opacity: progress.interpolate({
        inputRange: [0, 0.5],
        outputRange: [0, 1],
      }),
      transform: [{
        translateY: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [height, 0],
          extrapolate: 'clamp',
        })
      }]
    },
    overlayStyle: {
      opacity: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 0.5],
        extrapolate: 'clamp',
      }),
    },
  })
}
