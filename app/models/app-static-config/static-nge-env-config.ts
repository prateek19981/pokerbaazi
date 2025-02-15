import { Device } from '@baazi-games/rn-utils-device'

const qaConfig = {
  ngeEnvList: [
    {
      key: 'qa',
      title: 'QA',
      subTitle: '3.6.194.29:8080',
      apiUrl: 'http://3.6.194.29:5000/ngv3/',
      address: '3.6.194.29:8080',
      useSSL: false
    },
    {
      key: 'uat',
      title: 'UAT',
      subTitle: 'pokermainlobby.alphabetabox.com:443',
      apiUrl: 'https://nxtgenapiqa.alphabetabox.com/ngv3-uat',
      address: 'pokermainlobby.alphabetabox.com:443',
      useSSL: true
    },
    {
      key: 'eks-2',
      title: 'EKS QA',
      subTitle: 'pokerbaazi-mainlobby-0.alphabetabox.com:443',
      apiUrl: 'https://pokerbaazi-listing.alphabetabox.com/',
      address: 'pokerbaazi-mainlobby-0.alphabetabox.com:443',
      useSSL: true
    },
    {
      key: 'qa-2',
      title: 'QA 2',
      subTitle: '65.1.36.60:8080',
      apiUrl: 'http://65.1.36.60:5000/ngv3/',
      address: '65.1.36.60:8080',
      useSSL: false
    },
    {
      key: 'test-env',
      title: 'Test Env',
      subTitle: 'test-mainlobby-0.alphabetabox.com:443',
      apiUrl: 'https://test-listing.alphabetabox.com',
      address: 'test-mainlobby-0.alphabetabox.com:443',
      useSSL: true
    },
    {
      key: 'test-env-2',
      title: 'Test Env 2',
      subTitle: 'test2-mainlobby-0.alphabetabox.com:443',
      apiUrl: 'https://test2-listing.alphabetabox.com',
      address: 'test2-mainlobby-0.alphabetabox.com:443',
      useSSL: true
    },
    {
      key: 'test-env-3',
      title: 'Test Env 3',
      subTitle: 'test3-mainlobby-0.alphabetabox.com:443',
      apiUrl: 'https://test3-listing.alphabetabox.com',
      address: 'test3-mainlobby-0.alphabetabox.com:443',
      useSSL: true
    },
    {
      key: 'test-env-4',
      title: 'Test Env 4',
      subTitle: 'test4-mainlobby-0.alphabetabox.com:443',
      apiUrl: 'https://test4-listing.alphabetabox.com',
      address: 'test4-mainlobby-0.alphabetabox.com:443',
      useSSL: true
    }
  ],
  ngeTourEnvList: [
    {
      key: 'tour-env-1',
      title: '1',
      subTitle: 'testtour-mainlobby-0.alphabetabox.com:443',
      apiUrl: 'https://testtour-game-api.alphabetabox.com',
      address: 'testtour-mainlobby-0.alphabetabox.com:443',
      serverUrls: [
        'testtour-mainlobby-0.alphabetabox.com:443'
      ],
      useSSL: true
    },
    {
      key: 'tour-env-2',
      title: '2',
      subTitle: 'test2tour-mainlobby-0.alphabetabox.com:443',
      apiUrl: 'https://test2tour-game-api.alphabetabox.com',
      address: 'test2tour-mainlobby-0.alphabetabox.com:443',
      serverUrls: [
        'test2tour-mainlobby-0.alphabetabox.com:443'
      ],
      useSSL: true
    },
    {
      key: 'tour-env-3',
      title: '3',
      subTitle: 'test3tour-mainlobby-0.alphabetabox.com:443',
      apiUrl: 'https://test3tour-game-api.alphabetabox.com',
      address: 'test3tour-mainlobby-0.alphabetabox.com:443',
      serverUrls: [
        'test3tour-mainlobby-0.alphabetabox.com:443'
      ],
      useSSL: true
    },
    {
      key: 'tour-env-pb-load-tl',
      title: 'PB Load TL',
      subTitle: 'pbload-tourlobby-0.alphabetabox.com:443',
      apiUrl: 'https://pbload-game-api.alphabetabox.com',
      address: 'pbload-tourlobby-0.alphabetabox.com:443',
      serverUrls: [
        'pbload-tourlobby-0.alphabetabox.com:443'
      ],
      useSSL: true
    },
    {
      key: 'tour-env-pb-load-ml',
      title: 'PB Load ML',
      subTitle: 'pbload-mainlobby-0.alphabetabox.com:443',
      apiUrl: 'https://pbload-game-api.alphabetabox.com',
      address: 'pbload-mainlobby-0.alphabetabox.com:443',
      serverUrls: [
        'pbload-mainlobby-0.alphabetabox.com:443'
      ],
      useSSL: true
    },
    {
      key: 'tour-env-pb-pre-prod',
      title: 'PB Pre Prod',
      subTitle: 'pokerbaazitour-mainlobby-0.alphabetabox.com:443',
      apiUrl: 'https://pokerbaazitour-game-api.alphabetabox.com',
      address: 'pokerbaazitour-mainlobby-0.alphabetabox.com:443',
      serverUrls: [
        'pokerbaazitour-mainlobby-0.alphabetabox.com:443'
      ],
      useSSL: true
    },
    {
      key: 'tour-clusters-1',
      title: 'Tour Clusters 1',
      subTitle: 'pokerbaazitour-1, 2 & 3',
      apiUrl: 'https://platformtour-1-game-api.alphabetabox.com',
      address: 'pokerbaazitour-1-mainlobby-0.alphabetabox.com:443',
      serverUrls: [
        'pokerbaazitour-1-mainlobby-0.alphabetabox.com:443',
        'pokerbaazitour-2-mainlobby-0.alphabetabox.com:443',
        'pokerbaazitour-3-mainlobby-0.alphabetabox.com:443'
      ],
      useSSL: true
    }
  ]
}

const prodConfig = {
  ngeEnvList: [
    {
      key: 'prod',
      title: 'PROD',
      subTitle: 'pokermainlobby.pokerbaazi.com:443',
      apiUrl: 'https://pokerbaazi-listing.pokerbaazi.com',
      address: 'pokermainlobby.pokerbaazi.com:443',
      useSSL: true
    }
  ],
  ngeTourEnvList: [
    {
      key: 'prod',
      title: 'PROD',
      subTitle: 'pokerbaazitour-mainlobby-0.pokerbaazi.com:443',
      apiUrl: 'https://pokerbaazitour-game-api.pokerbaazi.com',
      serverUrls: [
        'pokerbaazitour-mainlobby-0.pokerbaazi.com:443'
      ],
      useSSL: true
    }
  ]
}

export const ngeEnvConfig = Device.isProd ? prodConfig : qaConfig
