import React, { useState, useEffect } from 'react';
import { Cpu, Zap, Activity, Code2, Play, RefreshCw, CheckCircle2, ToggleLeft, ToggleRight, Sparkles } from 'lucide-react';

type GateType = 'AND' | 'OR' | 'XOR' | 'NAND' | 'NOR';

export const CircuitLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'gate' | 'adc'>('gate');
  
  // Logic Gate Simulator State
  const [inputA, setInputA] = useState<boolean>(true);
  const [inputB, setInputB] = useState<boolean>(false);
  const [selectedGate, setSelectedGate] = useState<GateType>('AND');

  // ADC Noise Filter Simulator State
  const [adcRawValue, setAdcRawValue] = useState<number>(750);
  const [adcNoiseLevel, setAdcNoiseLevel] = useState<number>(45);
  const [filterAlpha, setFilterAlpha] = useState<number>(0.2);
  const [adcSamples, setAdcSamples] = useState<{ raw: number; filtered: number }[]>([]);
  const [isRunningAdc, setIsRunningAdc] = useState<boolean>(true);

  // Compute logic gate output
  const computeGateOutput = (a: boolean, b: boolean, gate: GateType): boolean => {
    switch (gate) {
      case 'AND': return a && b;
      case 'OR': return a || b;
      case 'XOR': return (a && !b) || (!a && b);
      case 'NAND': return !(a && b);
      case 'NOR': return !(a || b);
      default: return false;
    }
  };

  const currentOutput = computeGateOutput(inputA, inputB, selectedGate);

  // ADC Simulation Loop
  useEffect(() => {
    if (!isRunningAdc || activeTab !== 'adc') return;

    let filteredVal = adcRawValue;
    const interval = setInterval(() => {
      // Simulate noisy sensor data around base value
      const noise = (Math.random() - 0.5) * adcNoiseLevel * 2;
      const raw = Math.max(0, Math.min(1023, Math.round(adcRawValue + noise)));
      
      // Exponential moving average filter in code
      filteredVal = filteredVal + filterAlpha * (raw - filteredVal);

      setAdcSamples((prev) => {
        const next = [...prev, { raw, filtered: Math.round(filteredVal) }];
        if (next.length > 30) next.shift();
        return next;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [isRunningAdc, activeTab, adcRawValue, adcNoiseLevel, filterAlpha]);

  const gateTruthTables: Record<GateType, { a: boolean; b: boolean; out: boolean }[]> = {
    AND: [
      { a: false, b: false, out: false },
      { a: false, b: true, out: false },
      { a: true, b: false, out: false },
      { a: true, b: true, out: true },
    ],
    OR: [
      { a: false, b: false, out: false },
      { a: false, b: true, out: true },
      { a: true, b: false, out: true },
      { a: true, b: true, out: true },
    ],
    XOR: [
      { a: false, b: false, out: false },
      { a: false, b: true, out: true },
      { a: true, b: false, out: true },
      { a: true, b: true, out: false },
    ],
    NAND: [
      { a: false, b: false, out: true },
      { a: false, b: true, out: true },
      { a: true, b: false, out: true },
      { a: true, b: true, out: false },
    ],
    NOR: [
      { a: false, b: false, out: true },
      { a: false, b: true, out: false },
      { a: true, b: false, out: false },
      { a: true, b: true, out: false },
    ],
  };

  return (
    <section id="circuit-lab" className="py-16 px-4 sm:px-8 relative z-20 bg-black/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-semibold mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>Interactive Proof of Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-['Outfit']">
              Hardware & Signal <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">Simulator Lab</span>
            </h2>
            <p className="text-blue-100/70 text-sm sm:text-base max-w-2xl mt-2">
              Test B. Rakshana's hardware logic algorithms directly in your browser. Demonstrates core competence in Digital Electronics, Circuit Logic, and Embedded Signal Processing.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('gate')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
                activeTab === 'gate'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-lg'
                  : 'text-blue-200 hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Digital Logic Gate Tester</span>
            </button>
            <button
              onClick={() => setActiveTab('adc')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
                activeTab === 'adc'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-lg'
                  : 'text-blue-200 hover:text-white'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Microcontroller ADC Noise Filter</span>
            </button>
          </div>
        </div>

        {/* TAB 1: LOGIC GATE SIMULATOR */}
        {activeTab === 'gate' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Control Panel & Circuit Diagram */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-2xl">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
                  Logic Gate: {selectedGate}
                </span>
                <span className="text-xs text-blue-200/60 font-mono">
                  Supply: +5V DC | Status: Active
                </span>
              </div>

              {/* Gate Selectors */}
              <div className="flex flex-wrap gap-2 mb-8">
                {(['AND', 'OR', 'XOR', 'NAND', 'NOR'] as GateType[]).map((gate) => (
                  <button
                    key={gate}
                    onClick={() => setSelectedGate(gate)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
                      selectedGate === gate
                        ? 'bg-cyan-400 text-black border-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.4)]'
                        : 'bg-white/5 text-blue-200 border border-white/10 hover:border-white/20'
                    }`}
                  >
                    {gate} Gate
                  </button>
                ))}
              </div>

              {/* Input Switches */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {/* Input A Switch */}
                <div
                  onClick={() => setInputA(!inputA)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    inputA
                      ? 'bg-cyan-400/10 border-cyan-400/50 text-white shadow-[0_0_20px_rgba(34,211,238,0.15)]'
                      : 'bg-white/5 border-white/10 text-blue-200/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${inputA ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]' : 'bg-gray-600'}`} />
                    <div>
                      <span className="text-xs font-mono block text-blue-200">SIGNAL INPUT A</span>
                      <span className="text-lg font-bold font-mono">{inputA ? '1 (HIGH / +5V)' : '0 (LOW / 0V)'}</span>
                    </div>
                  </div>
                  {inputA ? <ToggleRight className="w-8 h-8 text-cyan-300" /> : <ToggleLeft className="w-8 h-8 text-gray-500" />}
                </div>

                {/* Input B Switch */}
                <div
                  onClick={() => setInputB(!inputB)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    inputB
                      ? 'bg-cyan-400/10 border-cyan-400/50 text-white shadow-[0_0_20px_rgba(34,211,238,0.15)]'
                      : 'bg-white/5 border-white/10 text-blue-200/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${inputB ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]' : 'bg-gray-600'}`} />
                    <div>
                      <span className="text-xs font-mono block text-blue-200">SIGNAL INPUT B</span>
                      <span className="text-lg font-bold font-mono">{inputB ? '1 (HIGH / +5V)' : '0 (LOW / 0V)'}</span>
                    </div>
                  </div>
                  {inputB ? <ToggleRight className="w-8 h-8 text-cyan-300" /> : <ToggleLeft className="w-8 h-8 text-gray-500" />}
                </div>
              </div>

              {/* Output Result Monitor */}
              <div
                className={`p-6 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 transition-all ${
                  currentOutput
                    ? 'bg-emerald-500/15 border-emerald-400/50 text-white shadow-[0_0_30px_rgba(16,185,129,0.2)]'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                }`}
              >
                <div>
                  <span className="text-xs font-mono tracking-widest uppercase block text-blue-200">
                    OUTPUT SIGNAL (Y = f(A, B))
                  </span>
                  <span className="text-3xl font-extrabold font-mono tracking-tight">
                    {currentOutput ? '1 (HIGH / LOGIC 1)' : '0 (LOW / LOGIC 0)'}
                  </span>
                  <span className="text-xs block text-blue-200/80 mt-1">
                    Voltage Level: {currentOutput ? '+5.0 Volts (Transistor Saturated)' : '0.0 Volts (Cut-off State)'}
                  </span>
                </div>

                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-2xl font-mono shadow-inner ${
                    currentOutput ? 'bg-emerald-400 text-black shadow-[0_0_20px_rgba(16,185,129,0.8)]' : 'bg-gray-800 text-gray-400'
                  }`}
                >
                  {currentOutput ? 'ON' : 'OFF'}
                </div>
              </div>
            </div>

            {/* Truth Table & Embedded C Code View */}
            <div className="lg:col-span-5 space-y-6">
              {/* Truth Table Box */}
              <div className="p-6 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-2xl">
                <h4 className="text-sm font-bold font-mono text-cyan-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  <span>Truth Table ({selectedGate})</span>
                </h4>

                <div className="overflow-hidden rounded-xl border border-white/10 font-mono text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-white/10 text-blue-200">
                      <tr>
                        <th className="p-3">INPUT A</th>
                        <th className="p-3">INPUT B</th>
                        <th className="p-3">OUTPUT Y</th>
                        <th className="p-3 text-right">STATE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {gateTruthTables[selectedGate].map((row, idx) => {
                        const isCurrentRow = row.a === inputA && row.b === inputB;
                        return (
                          <tr
                            key={idx}
                            className={`transition-colors ${
                              isCurrentRow
                                ? 'bg-cyan-400/20 text-cyan-300 font-bold border-l-4 border-cyan-400'
                                : 'text-blue-100/70 hover:bg-white/5'
                            }`}
                          >
                            <td className="p-3">{row.a ? '1' : '0'}</td>
                            <td className="p-3">{row.b ? '1' : '0'}</td>
                            <td className="p-3 font-bold">{row.out ? '1' : '0'}</td>
                            <td className="p-3 text-right text-[10px]">
                              {isCurrentRow ? 'ACTIVE <<' : '—'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Embedded C / Python Implementation Snippet */}
              <div className="p-6 rounded-3xl bg-black/60 border border-white/10 backdrop-blur-2xl font-mono text-xs">
                <div className="flex items-center justify-between mb-3 text-blue-200/70 border-b border-white/10 pb-2">
                  <span className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-cyan-300" />
                    <span>embedded_gate_logic.c</span>
                  </span>
                  <span className="text-[10px] text-cyan-300">ANSI C</span>
                </div>

                <pre className="text-cyan-200/90 leading-relaxed overflow-x-auto p-2 bg-white/5 rounded-lg">
                  {`// Bitwise Digital Gate Handler
#include <stdbool.h>

bool evaluate_${selectedGate.toLowerCase()}_gate(bool pin_a, bool pin_b) {
${
  selectedGate === 'AND'
    ? '    return (pin_a && pin_b);'
    : selectedGate === 'OR'
    ? '    return (pin_a || pin_b);'
    : selectedGate === 'XOR'
    ? '    return (pin_a ^ pin_b);'
    : selectedGate === 'NAND'
    ? '    return !(pin_a && pin_b);'
    : '    return !(pin_a || pin_b);'
}
}

// Current Execution Output:
// A=${inputA ? 1 : 0}, B=${inputB ? 1 : 0} => Y=${currentOutput ? 1 : 0}`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ADC NOISE FILTER SIMULATOR */}
        {activeTab === 'adc' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-2xl">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold block">
                    Embedded Signal Conditioning
                  </span>
                  <h3 className="text-xl font-bold text-white font-['Outfit']">Real-time ADC Noise Filter</h3>
                </div>
                <button
                  onClick={() => setIsRunningAdc(!isRunningAdc)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-2 transition-all ${
                    isRunningAdc
                      ? 'bg-amber-400 text-black shadow-[0_0_15px_rgba(251,191,36,0.4)]'
                      : 'bg-emerald-400 text-black shadow-[0_0_15px_rgba(52,211,153,0.4)]'
                  }`}
                >
                  {isRunningAdc ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isRunningAdc ? 'PAUSE SAMPLING' : 'RESUME SAMPLING'}</span>
                </button>
              </div>

              {/* Controls */}
              <div className="space-y-6 mb-8">
                <div>
                  <div className="flex justify-between text-xs font-mono text-blue-200 mb-2">
                    <span>Base Sensor Voltage Level (ADC Raw 0-1023)</span>
                    <span className="text-cyan-300 font-bold">{adcRawValue} / 1023 (~{(adcRawValue * 3.3 / 1023).toFixed(2)}V)</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="950"
                    value={adcRawValue}
                    onChange={(e) => setAdcRawValue(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono text-blue-200 mb-2">
                    <span>Simulated Thermal Noise Amplitude</span>
                    <span className="text-amber-300 font-bold">±{adcNoiseLevel} ADC units</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    value={adcNoiseLevel}
                    onChange={(e) => setAdcNoiseLevel(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono text-blue-200 mb-2">
                    <span>EMA Smoothing Factor (Alpha α)</span>
                    <span className="text-emerald-300 font-bold">{filterAlpha.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.8"
                    step="0.05"
                    value={filterAlpha}
                    onChange={(e) => setFilterAlpha(Number(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Live Oscilloscope Waveform Canvas */}
              <div className="p-4 rounded-2xl bg-black/60 border border-white/10">
                <div className="flex justify-between items-center mb-3 text-xs font-mono">
                  <span className="text-blue-200/80">LIVE SIGNAL WAVEFORM (30 SAMPLES)</span>
                  <div className="flex gap-4">
                    <span className="text-amber-400 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> Raw Noisy
                    </span>
                    <span className="text-cyan-300 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-cyan-300 inline-block" /> Filtered EMA
                    </span>
                  </div>
                </div>

                {/* SVG Oscilloscope Graph */}
                <div className="w-full h-44 bg-slate-950/80 rounded-xl border border-white/5 relative p-2 overflow-hidden">
                  {/* Grid lines */}
                  <div className="absolute inset-0 grid grid-rows-4 grid-cols-6 border-b border-white/5 opacity-20 pointer-events-none">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div key={i} className="border-r border-t border-cyan-500/30" />
                    ))}
                  </div>

                  {adcSamples.length > 1 && (
                    <svg className="w-full h-full overflow-visible">
                      {/* Raw noisy line */}
                      <polyline
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="1.5"
                        strokeDasharray="3,3"
                        points={adcSamples
                          .map((s, idx) => {
                            const x = (idx / (adcSamples.length - 1)) * 100;
                            const y = 100 - (s.raw / 1023) * 100;
                            return `${x}%,${y}%`;
                          })
                          .join(' ')}
                      />

                      {/* Filtered smooth line */}
                      <polyline
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="2.5"
                        points={adcSamples
                          .map((s, idx) => {
                            const x = (idx / (adcSamples.length - 1)) * 100;
                            const y = 100 - (s.filtered / 1023) * 100;
                            return `${x}%,${y}%`;
                          })
                          .join(' ')}
                      />
                    </svg>
                  )}
                </div>
              </div>
            </div>

            {/* Filter Explanation & Code Snippet */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-2xl">
                <h4 className="text-sm font-bold font-mono text-cyan-300 uppercase tracking-wider mb-3">
                  Signal Conditioning Benefits
                </h4>
                <ul className="space-y-3 text-xs text-blue-100/80">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Eliminates erratic sensor voltage spikes without external analog RC hardware filters.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Runs with <strong className="text-cyan-300">O(1) Memory</strong> and zero dynamic heap allocation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Ideal for thermistor, LDR, or accelerometer reading stabilization on AVR/ARM microcontrollers.</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-3xl bg-black/60 border border-white/10 backdrop-blur-2xl font-mono text-xs">
                <div className="flex items-center justify-between mb-3 text-blue-200/70 border-b border-white/10 pb-2">
                  <span className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-cyan-300" />
                    <span>adc_filter_engine.c</span>
                  </span>
                  <span className="text-[10px] text-cyan-300">Embedded C</span>
                </div>

                <pre className="text-cyan-200/90 leading-relaxed overflow-x-auto p-2 bg-white/5 rounded-lg">
                  {`// Exponential Moving Average (EMA)
uint16_t process_adc_sample(uint16_t raw_sample, float alpha) {
    static float filtered_voltage = 0.0f;
    filtered_voltage += alpha * ((float)raw_sample - filtered_voltage);
    return (uint16_t)filtered_voltage;
}`}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
