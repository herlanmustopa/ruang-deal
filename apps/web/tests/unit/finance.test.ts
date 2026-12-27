import { describe, expect, it } from "vitest";
import { getDeal, getDeals } from "@/lib/api";
import { project } from "@/lib/finance";
import type { ScenarioIndex } from "@/lib/types";

/**
 * 18 kasus regresi (6 aset × 3 skenario), dikunci dari demo GitHub Pages
 * pada commit 04589d7. Ini acuan kesetaraan UI, bukan validasi finansial.
 */
const expected: Record<string, [irr: string, multiple: string, sale: number][]> = {
  cikarang: [["10,0%", "1,76×", 37.5], ["15,2%", "2,30×", 50], ["17,2%", "2,53×", 55]],
  setiabudi: [["9,3%", "1,40×", 20.0325], ["17,4%", "1,84×", 26.71], ["20,4%", "2,03×", 29.381]],
  sima: [["8,8%", "1,55×", 48.7875], ["14,6%", "2,03×", 65.05], ["16,8%", "2,23×", 71.555]],
  dago: [["10,0%", "1,54×", 28.9125], ["16,8%", "2,03×", 38.55], ["19,3%", "2,23×", 42.405]],
  braga: [["6,7%", "1,33×", 11.8275], ["13,5%", "1,74×", 15.77], ["16,1%", "1,91×", 17.347]],
  bogor: [["10,1%", "1,69×", 34.5825], ["15,8%", "2,22×", 46.11], ["17,9%", "2,44×", 50.721]],
};

const labels = ["konservatif", "dasar", "optimistis"];

describe("project()", () => {
  it("covers every fixture", () => {
    expect(Object.keys(expected).sort()).toEqual(getDeals().map((d) => d.id).sort());
  });

  for (const [id, rows] of Object.entries(expected)) {
    rows.forEach(([irr, multiple, sale], i) => {
      it(`${id} · ${labels[i]}`, () => {
        const m = project(getDeal(id)!, i as ScenarioIndex);
        expect(m.irr).toBe(irr);
        expect(m.multiple).toBe(multiple);
        expect(m.sale).toBeCloseTo(sale, 6);
      });
    });
  }

  it("discounts flows to zero NPV at the IRR", () => {
    for (const d of getDeals()) {
      const m = project(d);
      const r = m.rate / 100;
      const npv = m.flows.reduce((s, v, t) => s + v / Math.pow(1 + r, t), 0);
      expect(Math.abs(npv)).toBeLessThan(1e-9);
    }
  });

  it("puts capital first and the sale in the final year", () => {
    const d = getDeal("dago")!;
    const m = project(d);
    expect(m.flows[0]).toBe(-d.capital);
    expect(m.flows).toHaveLength(d.cash.length + 1);
    expect(m.flows.at(-1)).toBeCloseTo(d.cash.at(-1)! + d.sale, 10);
  });
});
