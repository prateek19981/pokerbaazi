import * as React from "react"
import Svg, {
  SvgProps,
  Rect,
  G,
  Circle,
  Path,
  Defs,
  ClipPath,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={40}
    height={40}
    fill="none"
    {...props}
  >
    <Rect width={40} height={40} fill="#F27618" fillOpacity={0.08} rx={4} />
    <G clipPath="url(#a)">
      <G clipPath="url(#b)">
        <Circle cx={20} cy={20} r={12} fill="#F27618" />
        <Path
          fill="#fff"
          d="m24.274 22.114-3.346-2.51v-5.112a.929.929 0 1 0-1.859 0v5.577c0 .293.138.57.372.744l3.718 2.789a.924.924 0 0 0 .557.185.922.922 0 0 0 .744-.372.928.928 0 0 0-.186-1.3Z"
        />
      </G>
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M8 8h24v24H8z" />
      </ClipPath>
      <ClipPath id="b">
        <Path fill="#fff" d="M8 8h24v24H8z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default SvgComponent
