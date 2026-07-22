# tscircuit simulation examples

A runnable [tscircuit](https://github.com/tscircuit/tscircuit) project that
demonstrates every analog analysis from the analog simulation RFC:

- transient analysis
- DC operating point
- direct DC source sweep
- AC frequency sweep
- repeated component parameter sweeps

The example circuit is in [`circuit.tsx`](./circuit.tsx). Its voltage source
has both a DC value and an AC small-signal magnitude, so the same circuit can
be used by every analysis.

```sh
tsci dev
```

Each analysis emits its analysis-specific Circuit JSON result. Parameter sweep
results also reference the ordered sweep point that produced them.

See the
[Analog Simulation Analyses and Parameter Sweeps RFC](https://github.com/tscircuit/rfc/blob/main/rfcs/2026-07-20-analog-simulation-analyses-and-parameter-sweeps.md)
for the complete API and result schemas.
