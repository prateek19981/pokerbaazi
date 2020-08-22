import back from './assets/back.svg'

import lineArt2C from './assets/lineart/2C.svg'
import lineArt3C from './assets/lineart/3C.svg'
import lineArt4C from './assets/lineart/4C.svg'
import lineArt5C from './assets/lineart/5C.svg'
import lineArt6C from './assets/lineart/6C.svg'
import lineArt7C from './assets/lineart/7C.svg'
import lineArt8C from './assets/lineart/8C.svg'
import lineArt9C from './assets/lineart/9C.svg'
import lineArt10C from './assets/lineart/10C.svg'
import lineArtAC from './assets/lineart/AC.svg'
import lineArtJC from './assets/lineart/JC.svg'
import lineArtKC from './assets/lineart/KC.svg'
import lineArtQC from './assets/lineart/QC.svg'

import lineArt2D from './assets/lineart/2D.svg'
import lineArt3D from './assets/lineart/3D.svg'
import lineArt4D from './assets/lineart/4D.svg'
import lineArt5D from './assets/lineart/5D.svg'
import lineArt6D from './assets/lineart/6D.svg'
import lineArt7D from './assets/lineart/7D.svg'
import lineArt8D from './assets/lineart/8D.svg'
import lineArt9D from './assets/lineart/9D.svg'
import lineArt10D from './assets/lineart/10D.svg'
import lineArtAD from './assets/lineart/AD.svg'
import lineArtJD from './assets/lineart/JD.svg'
import lineArtKD from './assets/lineart/KD.svg'
import lineArtQD from './assets/lineart/QD.svg'

import lineArt2H from './assets/lineart/2H.svg'
import lineArt3H from './assets/lineart/3H.svg'
import lineArt4H from './assets/lineart/4H.svg'
import lineArt5H from './assets/lineart/5H.svg'
import lineArt6H from './assets/lineart/6H.svg'
import lineArt7H from './assets/lineart/7H.svg'
import lineArt8H from './assets/lineart/8H.svg'
import lineArt9H from './assets/lineart/9H.svg'
import lineArt10H from './assets/lineart/10H.svg'
import lineArtAH from './assets/lineart/AH.svg'
import lineArtJH from './assets/lineart/JH.svg'
import lineArtKH from './assets/lineart/KH.svg'
import lineArtQH from './assets/lineart/QH.svg'

import lineArt2S from './assets/lineart/2S.svg'
import lineArt3S from './assets/lineart/3S.svg'
import lineArt4S from './assets/lineart/4S.svg'
import lineArt5S from './assets/lineart/5S.svg'
import lineArt6S from './assets/lineart/6S.svg'
import lineArt7S from './assets/lineart/7S.svg'
import lineArt8S from './assets/lineart/8S.svg'
import lineArt9S from './assets/lineart/9S.svg'
import lineArt10S from './assets/lineart/10S.svg'
import lineArtAS from './assets/lineart/AS.svg'
import lineArtJS from './assets/lineart/JS.svg'
import lineArtKS from './assets/lineart/KS.svg'
import lineArtQS from './assets/lineart/QS.svg'

import solidArt2C from './assets/solid/2C.svg'
import solidArt3C from './assets/solid/3C.svg'
import solidArt4C from './assets/solid/4C.svg'
import solidArt5C from './assets/solid/5C.svg'
import solidArt6C from './assets/solid/6C.svg'
import solidArt7C from './assets/solid/7C.svg'
import solidArt8C from './assets/solid/8C.svg'
import solidArt9C from './assets/solid/9C.svg'
import solidArt10C from './assets/solid/10C.svg'
import solidArtAC from './assets/solid/AC.svg'
import solidArtJC from './assets/solid/JC.svg'
import solidArtKC from './assets/solid/KC.svg'
import solidArtQC from './assets/solid/QC.svg'

import solidArt2D from './assets/solid/2D.svg'
import solidArt3D from './assets/solid/3D.svg'
import solidArt4D from './assets/solid/4D.svg'
import solidArt5D from './assets/solid/5D.svg'
import solidArt6D from './assets/solid/6D.svg'
import solidArt7D from './assets/solid/7D.svg'
import solidArt8D from './assets/solid/8D.svg'
import solidArt9D from './assets/solid/9D.svg'
import solidArt10D from './assets/solid/10D.svg'
import solidArtAD from './assets/solid/AD.svg'
import solidArtJD from './assets/solid/JD.svg'
import solidArtKD from './assets/solid/KD.svg'
import solidArtQD from './assets/solid/QD.svg'

import solidArt2H from './assets/solid/2H.svg'
import solidArt3H from './assets/solid/3H.svg'
import solidArt4H from './assets/solid/4H.svg'
import solidArt5H from './assets/solid/5H.svg'
import solidArt6H from './assets/solid/6H.svg'
import solidArt7H from './assets/solid/7H.svg'
import solidArt8H from './assets/solid/8H.svg'
import solidArt9H from './assets/solid/9H.svg'
import solidArt10H from './assets/solid/10H.svg'
import solidArtAH from './assets/solid/AH.svg'
import solidArtJH from './assets/solid/JH.svg'
import solidArtKH from './assets/solid/KH.svg'
import solidArtQH from './assets/solid/QH.svg'

import solidArt2S from './assets/solid/2S.svg'
import solidArt3S from './assets/solid/3S.svg'
import solidArt4S from './assets/solid/4S.svg'
import solidArt5S from './assets/solid/5S.svg'
import solidArt6S from './assets/solid/6S.svg'
import solidArt7S from './assets/solid/7S.svg'
import solidArt8S from './assets/solid/8S.svg'
import solidArt9S from './assets/solid/9S.svg'
import solidArt10S from './assets/solid/10S.svg'
import solidArtAS from './assets/solid/AS.svg'
import solidArtJS from './assets/solid/JS.svg'
import solidArtKS from './assets/solid/KS.svg'
import solidArtQS from './assets/solid/QS.svg'

export interface CardMap {
  [key: string]: any
}

export const icons: CardMap = {
  back: back,
  lineart: {
    club: {
      two: lineArt2C,
      three: lineArt3C,
      four: lineArt4C,
      five: lineArt5C,
      six: lineArt6C,
      seven: lineArt7C,
      eight: lineArt8C,
      nine: lineArt9C,
      ten: lineArt10C,
      ace: lineArtAC,
      jack: lineArtJC,
      king: lineArtKC,
      queen: lineArtQC,
    },
    diamond: {
      two: lineArt2D,
      three: lineArt3D,
      four: lineArt4D,
      five: lineArt5D,
      six: lineArt6D,
      seven: lineArt7D,
      eight: lineArt8D,
      nine: lineArt9D,
      ten: lineArt10D,
      ace: lineArtAD,
      jack: lineArtJD,
      king: lineArtKD,
      queen: lineArtQD,
    },
    heart: {
      two: lineArt2H,
      three: lineArt3H,
      four: lineArt4H,
      five: lineArt5H,
      six: lineArt6H,
      seven: lineArt7H,
      eight: lineArt8H,
      nine: lineArt9H,
      ten: lineArt10H,
      ace: lineArtAH,
      jack: lineArtJH,
      king: lineArtKH,
      queen: lineArtQH,
    },
    spade: {
      two: lineArt2S,
      three: lineArt3S,
      four: lineArt4S,
      five: lineArt5S,
      six: lineArt6S,
      seven: lineArt7S,
      eight: lineArt8S,
      nine: lineArt9S,
      ten: lineArt10S,
      ace: lineArtAS,
      jack: lineArtJS,
      king: lineArtKS,
      queen: lineArtQS,
    },
  },
  solid: {
    club: {
      two: solidArt2C,
      three: solidArt3C,
      four: solidArt4C,
      five: solidArt5C,
      six: solidArt6C,
      seven: solidArt7C,
      eight: solidArt8C,
      nine: solidArt9C,
      ten: solidArt10C,
      ace: solidArtAC,
      jack: solidArtJC,
      king: solidArtKC,
      queen: solidArtQC,
    },
    diamond: {
      two: solidArt2D,
      three: solidArt3D,
      four: solidArt4D,
      five: solidArt5D,
      six: solidArt6D,
      seven: solidArt7D,
      eight: solidArt8D,
      nine: solidArt9D,
      ten: solidArt10D,
      ace: solidArtAD,
      jack: solidArtJD,
      king: solidArtKD,
      queen: solidArtQD,
    },
    heart: {
      two: solidArt2H,
      three: solidArt3H,
      four: solidArt4H,
      five: solidArt5H,
      six: solidArt6H,
      seven: solidArt7H,
      eight: solidArt8H,
      nine: solidArt9H,
      ten: solidArt10H,
      ace: solidArtAH,
      jack: solidArtJH,
      king: solidArtKH,
      queen: solidArtQH,
    },
    spade: {
      two: solidArt2S,
      three: solidArt3S,
      four: solidArt4S,
      five: solidArt5S,
      six: solidArt6S,
      seven: solidArt7S,
      eight: solidArt8S,
      nine: solidArt9S,
      ten: solidArt10S,
      ace: solidArtAS,
      jack: solidArtJS,
      king: solidArtKS,
      queen: solidArtQS,
    },
  },
}

export default Map
