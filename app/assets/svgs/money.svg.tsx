import * as React from "react"
import Svg, {
  SvgProps,
  Defs,
  ClipPath,
  Path,
  G,
  Ellipse,
  Circle,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={26} height={26} {...props}>
    <Defs>
      <ClipPath id="a">
        <Path d="M170 777h26v26h-26z" data-name="Rectangle 24721" />
      </ClipPath>
    </Defs>
    <G clipPath="url(#a)" transform="translate(-170 -777)">
      <G data-name="money (1)">
        <Path
          fill="#0e9347"
          d="M194.818 797.363h-23.636a1.185 1.185 0 0 1-1.182-1.181v-13a1.185 1.185 0 0 1 1.182-1.182h23.636a1.185 1.185 0 0 1 1.182 1.182v13a1.185 1.185 0 0 1-1.182 1.181Z"
          data-name="Path 8722"
        />
        <Path
          fill="#0d8944"
          d="M191.864 792.636a3.955 3.955 0 0 0-3.309 1.714 4.408 4.408 0 0 0-2.01-.532 4.134 4.134 0 0 0-4.077 3.545h12.35a1.2 1.2 0 0 0 1.182-1 4.209 4.209 0 0 0-4.136-3.727Z"
          data-name="Path 8723"
        />
        <Path
          fill="#3bb54a"
          d="M192.455 796.182h-18.91a2.371 2.371 0 0 0-2.363-2.364v-8.273a2.371 2.371 0 0 0 2.363-2.363h18.91a2.371 2.371 0 0 0 2.364 2.364v8.272a2.371 2.371 0 0 0-2.364 2.364Z"
          data-name="Path 8724"
        />
        <G
          fill="#0e9347"
          data-name="Group 13242"
          transform="translate(170 780.818)"
        >
          <Path
            d="M21.864 11.818a3.955 3.955 0 0 0-3.309 1.714 4.408 4.408 0 0 0-2.01-.532 4.059 4.059 0 0 0-3.723 2.364h9.632A2.358 2.358 0 0 1 24.759 13a4.272 4.272 0 0 0-2.895-1.182Z"
            data-name="Path 8725"
          />
          <Ellipse
            cx={4.727}
            cy={5.318}
            data-name="Ellipse 210"
            rx={4.727}
            ry={5.318}
            transform="translate(8.273 3.545)"
          />
          <Circle
            cx={1.182}
            cy={1.182}
            r={1.182}
            data-name="Ellipse 211"
            transform="translate(4.727 7.682)"
          />
          <Circle
            cx={1.182}
            cy={1.182}
            r={1.182}
            data-name="Ellipse 212"
            transform="translate(18.909 7.682)"
          />
        </G>
      </G>
    </G>
  </Svg>
)
export default SvgComponent
