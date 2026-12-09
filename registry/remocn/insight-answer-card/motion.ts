import { ramp } from "@/components/remocn/insight-orbit-network/motion";
export function answerDuration(hold = 30) {
  return 210 + Math.max(0, Math.round(Number.isFinite(hold) ? hold : 30));
}
export function answerMotion(frame: number, hold = 30) {
  return {
    total: answerDuration(hold),
    question: ramp(frame, 15, 32),
    reply: ramp(frame, 65, 91),
    metrics: ramp(frame, 96, 128),
    insights: [0, 1, 2, 3].map((i) => ramp(frame, 125 + i * 13, 145 + i * 13)),
  };
}
