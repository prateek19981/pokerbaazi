import * as React from "react"
import Svg, {
  SvgProps,
  Path,
  G,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={64}
    height={64}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      d="M32 0c17.66 0 32 14.34 32 32S49.66 64 32 64 0 49.66 0 32 14.34 0 32 0Z"
      opacity={0.2}
    />
    <Path
      fill="url(#b)"
      d="M31.448 5.517c14.616 0 26.483 11.867 26.483 26.483S46.064 58.483 31.448 58.483 4.966 46.616 4.966 32 16.832 5.517 31.448 5.517Z"
    />
    <G fill="#fff">
      <Path d="M26.483 44.138a1.242 1.242 0 0 0 1.241 1.241h7.448a1.241 1.241 0 1 0 0-2.482h-7.448a1.241 1.241 0 0 0-1.241 1.24Z" />
      <Path d="M41.38 20.552v-3.104a3.103 3.103 0 0 0-3.104-3.103H24.62a3.103 3.103 0 0 0-3.104 3.103v3.104a13.12 13.12 0 0 0 3.873 9.347l1.9 1.9-2.706 3.252a13.245 13.245 0 0 0-3.067 8.454v2.482a3.102 3.102 0 0 0 3.104 3.116h13.655A3.103 3.103 0 0 0 41.379 46v-2.483a13.245 13.245 0 0 0-3.066-8.454l-2.706-3.252 1.9-1.9a13.119 13.119 0 0 0 3.872-9.36Zm-8.33 10.29a1.241 1.241 0 0 0-.075 1.677l3.439 4.17a10.738 10.738 0 0 1 2.483 6.865v2.483a.62.62 0 0 1-.621.62H24.62a.62.62 0 0 1-.621-.62v-2.483c0-2.508.879-4.936 2.483-6.864l3.438-4.122a1.241 1.241 0 0 0-.074-1.676l-2.706-2.694A10.69 10.69 0 0 1 24 20.552v-3.104a.62.62 0 0 1 .62-.62h13.656a.62.62 0 0 1 .62.62v3.104a10.69 10.69 0 0 1-3.14 7.597l-2.706 2.694Z" />
    </G>
    <Defs>
      <LinearGradient
        id="a"
        x1={32}
        x2={32}
        y1={0}
        y2={64}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FBA928" />
        <Stop offset={1} stopColor="#FDCA10" />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={31.448}
        x2={31.448}
        y1={5.517}
        y2={58.483}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FBA928" />
        <Stop offset={1} stopColor="#FDCA10" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
