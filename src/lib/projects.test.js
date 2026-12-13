import { describe, expect, test } from "bun:test";
import { projects } from "./projects.ts";

describe("DineQR project facts", () => {
  test("payment processing remains demo-only without a live gateway", () => {
    const project = projects.find((item) => item.repo === "https://github.com/gida9/DineQR");
    expect(project?.payment).toEqual({ mode: "demo", liveGatewayConnected: false });
  });
  test("reports the supplied completed test results", () => {
    const project = projects.find((item) => item.name === "DineQR");
    expect(project?.testing).toEqual({ passed: 135, assertions: 825 });
  });
  test("is under active development", () => {
    expect(projects.find((item) => item.name === "DineQR")?.developmentStatus).toBe("active");
  });
});
