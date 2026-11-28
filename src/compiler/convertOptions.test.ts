import { expect } from "@std/expect";
import { OptionsState, Theme, TreeMode } from "../types/index.js";
import { CompilerApi } from "./CompilerApi.js";
import { convertOptions } from "./convertOptions.js";

function getCompilerApi(scriptKind: object, scriptTarget: object) {
  return {
    ScriptKind: scriptKind,
    ScriptTarget: scriptTarget,
  } as any as CompilerApi;
}

function getOptions(scriptKind: number, scriptTarget: number): OptionsState {
  return {
    compilerPackageName: "lpc",
    treeMode: TreeMode.forEachChild,
    scriptKind,
    scriptTarget,
    driverType: 1 as any,
    bindingEnabled: true,
    showFactoryCode: true,
    showInternals: false,
    showEfunDefinitions: false,
    theme: Theme.Dark,
  };
}

// deno-fmt-ignore
enum ScriptKindFrom { JSON = 0, LPC = 1 }
// deno-fmt-ignore
enum ScriptKindTo { LPC = 3, JSON = 4 }
// deno-fmt-ignore
enum ScriptTargetFrom { Latest = 0, LPC = 1 }
// deno-fmt-ignore
enum ScriptTargetTo { LPC = 5, Latest = 6 }
// deno-fmt-ignore
enum ScriptTargetNoLpc { Latest = 7 }

Deno.test("should return the options unchanged when there is no previous api", () => {
  const apiTo = getCompilerApi(ScriptKindTo, ScriptTargetTo);
  const options = getOptions(ScriptKindFrom.JSON, ScriptTargetFrom.Latest);
  expect(convertOptions(undefined, apiTo, options)).toBe(options);
});

Deno.test("should return the options unchanged when the api is the same", () => {
  const api = getCompilerApi(ScriptKindTo, ScriptTargetTo);
  const options = getOptions(ScriptKindTo.JSON, ScriptTargetTo.Latest);
  expect(convertOptions(api, api, options)).toBe(options);
});

Deno.test("should switch to the new api's LPC script kind and target", () => {
  const apiFrom = getCompilerApi(ScriptKindFrom, ScriptTargetFrom);
  const apiTo = getCompilerApi(ScriptKindTo, ScriptTargetTo);
  expect(convertOptions(apiFrom, apiTo, getOptions(ScriptKindFrom.JSON, ScriptTargetFrom.Latest))).toEqual({
    ...getOptions(ScriptKindFrom.JSON, ScriptTargetFrom.Latest),
    scriptKind: ScriptKindTo.LPC,
    scriptTarget: ScriptTargetTo.LPC,
  });
});

Deno.test("should fall back to the latest target when the new api has no LPC target", () => {
  const apiFrom = getCompilerApi(ScriptKindFrom, ScriptTargetFrom);
  const apiTo = getCompilerApi(ScriptKindTo, ScriptTargetNoLpc);
  expect(convertOptions(apiFrom, apiTo, getOptions(ScriptKindFrom.LPC, ScriptTargetFrom.LPC)).scriptTarget)
    .toEqual(ScriptTargetNoLpc.Latest);
});
