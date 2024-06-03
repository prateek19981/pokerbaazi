export const ngeSelectedEnvConfig = {
  env: 'qa',
  tourEnv: 'tour-eks'
}
export const ngeEnvConfig = {
  'ngeEnvList': [
    {
      'key': 'qa',
      'title': 'QA',
      'subTitle': '3.6.194.29:8080',
      'address': '3.6.194.29:8080',
      'apiUrl': 'https://nxtgenapiqa.alphabetabox.com/ngv3',
      'useSSL': false
    },
    {
      'key': 'uat',
      'title': 'UAT',
      'subTitle': 'pokermainlobby.alphabetabox.com:443',
      'address': 'pokermainlobby.alphabetabox.com:443',
      'apiUrl': 'https://nxtgenapiqa.alphabetabox.com/ngv3-uat',
      'useSSL': true
    },
    {
      'key': 'eks-1',
      'title': 'EKS-1',
      'subTitle': 'pokermainlobby-v2.alphabetabox.com:443',
      'address': 'pokermainlobby-v2.alphabetabox.com:443',
      'apiUrl': 'https://poker-api-v2.alphabetabox.com/v3',
      'useSSL': true
    },
    {
      'key': 'eks-2',
      'title': 'EKS-2',
      'subTitle': 'pokerbaazi-mainlobby-0.alphabetabox.com:443',
      'address': 'pokerbaazi-mainlobby-0.alphabetabox.com:443',
      'apiUrl': 'https://pokerbaazi-listing.alphabetabox.com/',
      'useSSL': true
    },
    {
      'key': 'test',
      'title': 'Test',
      'subTitle': 'test-mainlobby.alphabetabox.com:443',
      'address': 'test-mainlobby.alphabetabox.com:443',
      'apiUrl': 'https://test-listing.alphabetabox.com/',
      'useSSL': true
    }
  ],
  'ngeTourEnvList': [
    {
      'key': 'tour-eks',
      'title': 'EKS',
      'subTitle': 'pokerbaazitour-mainlobby-0.alphabetabox.com:443',
      'address': 'pokerbaazitour-mainlobby-0.alphabetabox.com:443',
      'apiUrl': 'https://pokerbaazitour-game-api.alphabetabox.com',
      'useSSL': true
    },
    {
      'key': 'tour-env-3',
      'title': 'Test 3 tour',
      'subTitle': 'test3tour-mainlobby-0.alphabetabox.com:443',
      'address': 'test3tour-mainlobby-0.alphabetabox.com:443',
      'apiUrl': 'https://test3tour-game-api.alphabetabox.com',
      'useSSL': true
    },
    {
      'key': 'tour-env',
      'title': 'Test tour',
      'subTitle': 'testtour-mainlobby-0.alphabetabox.com:443',
      'address': 'testtour-mainlobby-0.alphabetabox.com:443',
      'apiUrl': 'https://testtour-game-api.alphabetabox.com',
      'useSSL': true
    }
  ]
}
