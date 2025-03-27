import * as React from "react"
import Svg, {
  SvgProps,
  Defs,
  LinearGradient,
  Stop,
  ClipPath,
  Path,
  G,
} from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: style */
const SvgComponent = (props: SvgProps) => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} {...props}>
    <Defs>
      <LinearGradient id="b" x1={-0.28} x2={-0.229} y1={1.245} y2={1.227}>
        <Stop offset={0} stopColor="#fff" stopOpacity={0.2} />
        <Stop offset={1} stopColor="#fff" stopOpacity={0} />
      </LinearGradient>
      <ClipPath id="a">
        <Path
          d="M0 0h24v24H0z"
          style={{
            fill: "#d8d6d6",
          }}
          transform="translate(23 203)"
        />
      </ClipPath>
    </Defs>
    <G
      style={{
        clipPath: "url(#a)",
      }}
      transform="translate(-23 -203)"
    >
      <Path
        d="M43.5 212H42v-2a7 7 0 0 0-14 0v2h-1.5a.5.5 0 0 0-.5.5V225a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-12.5a.5.5 0 0 0-.5-.5Zm-4.5 0h-8v-2a4 4 0 1 1 8 0Z"
        className="c"
      />
      <Path
        d="M6 7a6 6 0 0 1 12 0v2h-1V7A5 5 0 0 0 7 7v2H6Z"
        style={{
          fill: "#f2f2f2",
        }}
        transform="translate(23 203)"
      />
      <Path
        d="M20 22a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V10h16Z"
        style={{
          fill: "#ffca28",
        }}
        transform="translate(23 203)"
      />
      <Path
        d="M6 22V10H4v12a1 1 0 0 0 1 1h1.75c-.413 0-.75-.449-.75-1Z"
        style={{
          fill: "#fff",
          opacity: 0.2,
        }}
        transform="translate(23 203)"
      />
      <Path
        d="M41 213v12c0 .551-.337 1-.75 1H42a1 1 0 0 0 1-1v-12h-2Z"
        className="g"
      />
      <Path
        d="m33.818 219.608-.318 2.837a.5.5 0 0 0 .5.555h2a.5.5 0 0 0 .5-.555l-.315-2.836A1.978 1.978 0 0 0 37 218a2 2 0 0 0-4 0 1.978 1.978 0 0 0 .818 1.608Z"
        className="c"
      />
      <Path
        d="M12 14a1 1 0 0 1 .432 1.9.5.5 0 0 0-.279.505l.289 2.6h-.883l.289-2.6a.5.5 0 0 0-.279-.505A1 1 0 0 1 12 14Z"
        style={{
          fill: "#5c6671",
        }}
        transform="translate(23 203)"
      />
      <Path
        d="M34.612 218.938a.975.975 0 0 1-.112-.438 1 1 0 0 1 1-1 .985.985 0 0 1 .408.092 1 1 0 1 0-1.34 1.3c.019.014.026.034.044.046ZM35.278 220.53l-.116-1.045c-.033-.028-.053-.069-.093-.088a1.021 1.021 0 0 1-.258-.183.48.48 0 0 1 .038.189l-.29 2.597h.556Z"
        className="g"
      />
      <Path
        d="M20.5 9H19V7A7 7 0 0 0 5 7v2H3.5a.5.5 0 0 0-.5.5V22a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9.5a.5.5 0 0 0-.5-.5ZM16 9H8V7a4 4 0 1 1 8 0Z"
        style={{
          fill: "url(#b)",
        }}
        transform="translate(23 203)"
      />
    </G>
  </Svg>
)
export default SvgComponent
