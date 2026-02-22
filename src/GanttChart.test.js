// src/GanttChart.test.js
import dayjs from "dayjs";
import { computeSchedule } from "./computeSchedule.js";

// describe("GanttChart scheduling logic", () => {
//   it("should schedule two tasks with needs to finish before correctly", () => {
//     // Task 1: due April 30, duration 1d
//     // Task 2: needs to finish before Task 1, duration 1d
//     // Task 2 should finish by April 29, start April 28
//     // Task 1 should start April 29, finish April 30
//     const events = [
//       { id: "1", desc: "Task 1", duration: 1, dueDate: "2026-04-30", needsToFinishBefore: "" },
//       { id: "2", desc: "Task 2", duration: 1, dueDate: null, needsToFinishBefore: "1" },
//     ];
//     const schedule = computeSchedule(events);
//     expect(schedule["1"].latestStart.format("YYYY-MM-DD")).toBe("2026-04-29");
//     expect(schedule["1"].latestFinish.format("YYYY-MM-DD")).toBe("2026-04-30");
//     expect(schedule["2"].latestStart.format("YYYY-MM-DD")).toBe("2026-04-28");
//     expect(schedule["2"].latestFinish.format("YYYY-MM-DD")).toBe("2026-04-29");
//   });
// });
