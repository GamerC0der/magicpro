import FaultyTerminal from "@/components/faulty-terminal"

export default function TerminalBackground() {
  return (
    <div className="w-screen h-screen overflow-hidden">
      <FaultyTerminal
        className="w-full h-full"
        scale={1.5}
        gridMul={[2, 1]}
        digitSize={1.5}
        scanlineIntensity={0.3}
        glitchAmount={1.2}
        flickerAmount={0.8}
        noiseAmp={0.8}
        chromaticAberration={0.5}
        curvature={0.1}
        tint="#00ff88"
        mouseReact={true}
        mouseStrength={0.3}
        brightness={0.8}
      />
    </div>
  )
}
