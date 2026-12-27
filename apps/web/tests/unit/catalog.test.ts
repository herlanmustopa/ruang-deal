import { describe, expect, it } from "vitest";
import { getDeals } from "@/lib/api";
import { search, type ListQuery } from "@/lib/catalog";

const base: ListQuery = { query: "", filters: {}, sort: { key: "", ascending: true } };
const ids = (q: Partial<ListQuery>) => search(getDeals(), { ...base, ...q }).map((d) => d.id);

describe("search()", () => {
  it("returns every deal in fixture order by default", () => {
    expect(ids({})).toEqual(["cikarang", "setiabudi", "sima", "dago", "braga", "bogor"]);
  });

  it("Bandung + Conditional gives two demo assets", () => {
    expect(ids({ query: "Bandung", filters: { ready: "Conditional" } })).toEqual(["setiabudi", "braga"]);
  });

  it("matches name, city and type case-insensitively", () => {
    expect(ids({ query: "  hospitalitas " })).toEqual(["dago"]);
    expect(ids({ query: "jakarta" })).toEqual(["sima"]);
  });

  it("filters capital bands by option index", () => {
    expect(ids({ filters: { capital: "Hingga Rp20 miliar" } })).toEqual(["setiabudi", "braga"]);
    expect(ids({ filters: { capital: "Di atas Rp20–30 miliar" } })).toEqual(["dago", "bogor"]);
    expect(ids({ filters: { capital: "Di atas Rp30 miliar" } })).toEqual(["cikarang", "sima"]);
  });

  it("filters holding period", () => {
    expect(ids({ filters: { years: "Lebih dari 5 tahun" } })).toEqual(["cikarang", "sima", "bogor"]);
  });

  it("sorts by base-case IRR both ways", () => {
    expect(ids({ sort: { key: "rate", ascending: false } })[0]).toBe("setiabudi");
    expect(ids({ sort: { key: "rate", ascending: true } })[0]).toBe("braga");
  });

  it("sorts names with Indonesian collation", () => {
    expect(ids({ sort: { key: "name", ascending: true } })).toEqual([
      "bogor",
      "braga",
      "cikarang",
      "dago",
      "setiabudi",
      "sima",
    ]);
  });

  it("restricts to saved ids", () => {
    expect(ids({ only: new Set(["bogor", "setiabudi"]) })).toEqual(["setiabudi", "bogor"]);
  });
});
