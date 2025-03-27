import * as React from "react"
import Svg, { SvgProps, Defs, ClipPath, Rect, G, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={76} height={76} {...props}>
    <Defs>
      <ClipPath id="a">
        <Rect
          width={70}
          height={70}
          fill="#d3c9c9"
          stroke="#fff"
          strokeWidth={3}
          rx={35}
        />
      </ClipPath>
    </Defs>
    <G fill="#d3c9c9" stroke="#fff" strokeWidth={3}>
      <Rect width={76} height={76} stroke="none" rx={38} />
      <Rect width={73} height={73} x={1.5} y={1.5} fill="none" rx={36.5} />
    </G>
    <G clipPath="url(#a)" transform="translate(3 3)">
      <Path
        fill="#f27618"
        d="M69.666 34.667a35 35 0 1 1-35-35 35 35 0 0 1 35 35Z"
      />
      <Path
        fill="#fff"
        d="M33.266 30.467h2.8a2.8 2.8 0 0 1 2.8 2.8v15.4a2.8 2.8 0 0 1-2.8 2.8h-2.8a2.8 2.8 0 0 1-2.8-2.8v-15.4a2.8 2.8 0 0 1 2.8-2.8Zm5.6-8.4a4.2 4.2 0 1 1-4.2-4.2 4.2 4.2 0 0 1 4.2 4.2Z"
      />
    </G>
  </Svg>
)
export default SvgComponent
