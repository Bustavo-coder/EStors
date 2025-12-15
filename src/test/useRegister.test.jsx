import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import useRegister from "../customHooks/useRegister";
describe("useRegister", () => {
  it("should return firstname and a successfull messgae", () => {
    const userDetails = {
      firstname: "Agbor",
      lastname: "Ade",
      password: "12344424",
      email: "smauel@example.com",
    };
    const { result } = renderHook(() => useRegister(userDetails));
    expect(result.current.name).toBe("Agbor");
    expect(result.current.message).toBe("Registerd Succsefully");
    expect(result.current.lastname).toBe("Ade");
  });
});
