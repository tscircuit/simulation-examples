import { analog } from "tscircuit"

export default () => (
  <board routingDisabled>
    <voltagesource
      name="Vin"
      voltage="5V"
      acMagnitude="1V"
      acPhase="0deg"
    />
    <resistor
      name="Rload"
      resistance="1kΩ"
      connections={{ pin1: ".Vin > .pin1", pin2: ".Vin > .pin2" }}
    />
    <voltageprobe name="Vout" connectsTo=".Rload > .pin1" />

    <analog.transientsimulation
      name="startup"
      duration="10ms"
      timePerStep="10us"
      spiceEngine="ngspice"
    />

    <analog.dcoperatingpointsimulation name="load-sweep" spiceEngine="ngspice">
      <analog.sweepparameter
        name="load-resistance"
        parameterType="resistance"
        resistorRef=".Rload"
        values={["100Ω", "330Ω", "1kΩ", "3.3kΩ", "10kΩ"]}
      />
    </analog.dcoperatingpointsimulation>

    <analog.dcsweepsimulation
      name="line-regulation"
      sweepSource=".Vin"
      sweepStart="0V"
      sweepStop="5V"
      sweepStep="0.1V"
      spiceEngine="ngspice"
    />

    <analog.acsweepsimulation
      name="frequency-response"
      sweepType="decade"
      samplesPerInterval={20}
      startFrequency="10Hz"
      stopFrequency="1MHz"
      spiceEngine="ngspice"
    />
  </board>
)
