import { analog } from "tscircuit"

export default () => (
  <board routingDisabled>
    <voltagesource
      name="V1"
      voltage="5V"
      acMagnitude="1V"
      acPhase="0deg"
    />
    <resistor
      name="R1"
      resistance="1kΩ"
      footprint="0402"
    />
    <ammeter
      name="A1"
      connections={{ pos: ".V1 > .pin1", neg: ".R1 > .pin1" }}
    />
    <trace name="load-negative" from=".R1 > .pin2" to=".V1 > .pin2" />
    <voltageprobe name="Vout" connectsTo=".R1 > .pin1" />

    <analog.transientsimulation
      name="startup"
      duration="10ms"
      timePerStep="10us"
    />

    <analog.dcoperatingpointsimulation name="load-sweep">
      <analog.sweepparameter
        name="load-resistance"
        parameterType="resistance"
        resistorRef=".R1"
        values={["100Ω", "330Ω", "1kΩ", "3.3kΩ", "10kΩ"]}
      />
    </analog.dcoperatingpointsimulation>

    <analog.dcsweepsimulation
      name="line-regulation"
      sweepSource=".V1"
      sweepStart="0V"
      sweepStop="5V"
      sweepStep="0.1V"
    />

    <analog.acsweepsimulation
      name="frequency-response"
      sweepType="decade"
      samplesPerInterval={20}
      startFrequency="10Hz"
      stopFrequency="1MHz"
    />
  </board>
)
