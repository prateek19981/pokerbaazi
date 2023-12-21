export const Lotties = {}

export const getLottieSource = (lottieId, required = false) => {
  if (!Lotties[lottieId]) {
    switch (lottieId) {
      case 0:
        Lotties[lottieId] = require('./emoji-lottie-0.json')
        break
      case 1:
        Lotties[lottieId] = require('./emoji-lottie-1.json')
        break
      case 2:
        Lotties[lottieId] = require('./emoji-lottie-2.json')
        break
      case 3:
        Lotties[lottieId] = require('./emoji-lottie-3.json')
        break
      case 4:
        Lotties[lottieId] = require('./emoji-lottie-4.json')
        break
      case 5:
        Lotties[lottieId] = require('./emoji-lottie-5.json')
        break
      case 6:
        Lotties[lottieId] = require('./emoji-lottie-6.json')
        break
      case 7:
        Lotties[lottieId] = require('./emoji-lottie-7.json')
        break
      case 8:
        Lotties[lottieId] = require('./emoji-lottie-8.json')
        break
      case 9:
        Lotties[lottieId] = require('./emoji-lottie-9.json')
        break
      case 10:
        Lotties[lottieId] = require('./emoji-lottie-10.json')
        break
      case 11:
        Lotties[lottieId] = require('./emoji-lottie-11.json')
        break
      case 12:
        Lotties[lottieId] = require('./emoji-lottie-12.json')
        break
      case 13:
        Lotties[lottieId] = require('./emoji-lottie-13.json')
        break
      case 14:
        Lotties[lottieId] = require('./emoji-lottie-14.json')
        break
      case 16:
        Lotties[lottieId] = require('./emoji-lottie-16.json')
        break
      case 17:
        Lotties[lottieId] = require('./emoji-lottie-17.json')
        break
      case 18:
        Lotties[lottieId] = require('./emoji-lottie-18.json')
        break
      case 19:
        Lotties[lottieId] = require('./emoji-lottie-19.json')
        break
      case 20:
        Lotties[lottieId] = require('./emoji-lottie-20.json')
        break
      case 21:
        Lotties[lottieId] = require('./emoji-lottie-21.json')
        break
      case 22:
        Lotties[lottieId] = require('./emoji-lottie-22.json')
        break
      case 23:
        Lotties[lottieId] = require('./emoji-lottie-23.json')
        break
      case 24:
        Lotties[lottieId] = require('./emoji-lottie-24.json')
        break
      case 25:
        Lotties[lottieId] = require('./emoji-lottie-25.json')
        break
      case 26:
        Lotties[lottieId] = require('./emoji-lottie-26.json')
        break
      case 27:
        Lotties[lottieId] = require('./emoji-lottie-27.json')
        break
      case 28:
        Lotties[lottieId] = require('./emoji-lottie-28.json')
        break
      case 29:
        Lotties[lottieId] = require('./emoji-lottie-29.json')
        break
      case 30:
        Lotties[lottieId] = require('./emoji-lottie-30.json')
        break
      case 31:
        Lotties[lottieId] = require('./emoji-lottie-31.json')
        break
      case 32:
        Lotties[lottieId] = require('./emoji-lottie-32.json')
        break
      case 33:
        Lotties[lottieId] = require('./emoji-lottie-33.json')
        break
      case 34:
        Lotties[lottieId] = require('./emoji-lottie-34.json')
        break
      case 35:
        Lotties[lottieId] = require('./emoji-lottie-35.json')
        break
      case 36:
        Lotties[lottieId] = require('./emoji-lottie-36.json')
        break
      case 37:
        Lotties[lottieId] = require('./emoji-lottie-37.json')
        break
      case 100:
        Lotties[lottieId] = require('./emoji-lottie-100.json')
        break
      case 101:
        Lotties[lottieId] = require('./emoji-lottie-101.json')
        break
      case 102:
        Lotties[lottieId] = require('./emoji-lottie-102.json')
        break
      case 103:
        Lotties[lottieId] = require('./emoji-lottie-103.json')
        break
      case 104:
        Lotties[lottieId] = require('./emoji-lottie-104.json')
        break
      case 105:
        Lotties[lottieId] = require('./emoji-lottie-105.json')
        break
      case 106:
        Lotties[lottieId] = require('./emoji-lottie-106.json')
        break
      case 107:
        Lotties[lottieId] = require('./emoji-lottie-107.json')
        break
      case 108:
        Lotties[lottieId] = require('./emoji-lottie-108.json')
        break
      case 109:
        Lotties[lottieId] = require('./emoji-lottie-109.json')
        break
      case 110:
        Lotties[lottieId] = require('./emoji-lottie-110.json')
        break
      case 111:
        Lotties[lottieId] = require('./emoji-lottie-111.json')
        break
      case 112:
        Lotties[lottieId] = require('./emoji-lottie-112.json')
        break
      default:
        if (required) {
          return require('./emoji-lottie-0.json')
        }
    }
  }
  return Lotties[lottieId]
}
