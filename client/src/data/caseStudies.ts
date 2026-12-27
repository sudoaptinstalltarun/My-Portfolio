export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  overview: string;
  equations: string[];
  specsTable: { label: string; value: string; unit?: string }[];
  performanceMetrics?: { modelName: string; aucRoc: number; far: string; notes: string }[];
  engineeringHighlights: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "aerothon-2026",
    title: "AeroTHON · Flight dynamics in MATLAB",
    subtitle: "Simulated quadrotor",
    overview:
      "I compared PID and LQR roll responses and tested the effect of wind on a 1.8 kg quadrotor model. The simulation includes a 100 g payload and a 4S battery.",
    equations: [
      "Takeoff mass = 1.70 + 0.10 = 1.80 kg",
      "Ixx = Iyy = 4 × 0.082 × 0.20² = 0.01312 kg·m²",
      "Izz = 1.2 × Ixx = 0.015744 kg·m²",
      "Nominal energy = 14.8 V × 3.3 Ah = 48.84 Wh",
    ],
    specsTable: [
      { label: "Battery", value: "4S LiPo · 3300 mAh" },
      { label: "Takeoff mass", value: "1.8 kg" },
      { label: "Payload", value: "100 g" },
      { label: "Propellers", value: "10 × 4.5 in" },
      { label: "Design thrust / weight", value: "2.87 ∶ 1" },
      { label: "Hover estimate in README", value: "≈ 11.7 min" },
    ],
    engineeringHighlights: [
      "I used the arm length and motor mass in the project’s simplified inertia model to set up the roll and pitch response.",
      "The PID trace overshoots the command. The LQR trace settles at a lower roll angle, so I check final tracking error alongside overshoot.",
      "The wind test introduces a 0.5 s gust at three seconds and compares the resulting roll angles across several wind speeds.",
    ],
  },
  {
    id: "deepspace-anomaly",
    title: "Spacecraft telemetry · Anomaly detection",
    subtitle: "Simulated sensor data",
    overview:
      "I compared four methods for finding unusual readings in simulated telemetry. The engine data follows the structure of C-MAPSS. The spacecraft and solar wind inputs also come from simulations.",
    equations: [
      "False alarm rate = FP / (FP + TN)",
      "Remaining life = final cycle − current cycle",
      "MAE = mean absolute prediction error",
    ],
    specsTable: [
      { label: "Engine data", value: "Synthetic, C-MAPSS style" },
      { label: "Telemetry", value: "Simulated" },
      { label: "Highest AUC", value: "Isolation Forest" },
      { label: "Remaining life MAE", value: "51.78 cycles" },
    ],
    performanceMetrics: [
      {
        modelName: "Isolation Forest",
        aucRoc: 0.976,
        far: "2.4%",
        notes: "Lowest false alarm rate in this run.",
      },
      { modelName: "PCA reconstruction", aucRoc: 0.703, far: "3.0%", notes: "Proxy for an autoencoder." },
      { modelName: "One-Class SVM", aucRoc: 0.766, far: "5.9%", notes: "More false alarms than PCA." },
      {
        modelName: "Z-score baseline",
        aucRoc: 0.975,
        far: "8.0%",
        notes: "Similar AUC to Isolation Forest, with more false alarms.",
      },
    ],
    engineeringHighlights: [
      "I compared the models using AUC and false alarm rate. A false alarm can trigger an unnecessary recovery action.",
      "The pipeline uses PCA reconstruction error for the row labelled autoencoder in the README. A recurrent LSTM model remains future work.",
      "I used a dashboard to show how sensor anomalies would change the system’s recovery decisions.",
    ],
  },
];
