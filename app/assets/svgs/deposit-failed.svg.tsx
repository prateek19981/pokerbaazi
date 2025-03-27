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
    <Rect width={40} height={40} fill="#D53649" fillOpacity={0.08} rx={4} />
    <G clipPath="url(#a)">
      <G clipPath="url(#b)">
        <Circle cx={20} cy={20} r={12} fill="#D00E1B" />
        <Path
          stroke="#fff"
          strokeLinecap="round"
          strokeWidth={1.5}
          d="m23.6 16.399-7.2 7.2M23.6 23.601l-7.2-7.2"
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
