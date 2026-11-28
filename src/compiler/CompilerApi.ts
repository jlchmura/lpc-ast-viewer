import * as lpc from "lpc";
import { CompilerPackageNames } from "./compilerVersions.generated.js";

// The published @lpc-lang/core typings are built with `stripInternal` and declare
// enums as `const enum`. The runtime bundle still ships every enum as a real object
// along with the internals this viewer inspects, so the types below describe what
// is actually there at runtime.

/** A `const enum` as the plain (reverse-mapped) object the runtime bundle exports. */
export type EnumObject<E> = { readonly [K in keyof E]: E[K] } & { readonly [value: number]: string };

/** Internal `FlowFlags` enum (stripped from the published typings). */
export interface FlowFlagsEnum {
  readonly Unreachable: number;
  readonly Start: number;
  readonly BranchLabel: number;
  readonly LoopLabel: number;
  readonly Assignment: number;
  readonly TrueCondition: number;
  readonly FalseCondition: number;
  readonly SwitchClause: number;
  readonly ArrayMutation: number;
  readonly Call: number;
  readonly ReduceLabel: number;
  readonly Referenced: number;
  readonly Shared: number;
  readonly [name: string]: number | string;
  readonly [value: number]: string;
}

/** Internal flow graph node (stripped from the published typings). */
export interface FlowNode {
  flags: number;
  id?: number;
  node?: any;
  antecedent?: FlowNode | FlowNode[];
  antecedents?: FlowNode[];
}

export interface CompilerApi {
  createSourceFile: typeof lpc.createSourceFile;
  createProgram: typeof lpc.createProgram;
  getDefaultLibFileName: typeof lpc.getDefaultLibFileName;
  forEachChild: typeof lpc.forEachChild;
  ScriptTarget: EnumObject<typeof lpc.ScriptTarget>;
  ScriptKind: EnumObject<typeof lpc.ScriptKind>;
  SyntaxKind: EnumObject<typeof lpc.SyntaxKind>;
  ModifierFlags: EnumObject<typeof lpc.ModifierFlags>;
  ModuleKind: EnumObject<typeof lpc.ModuleKind>;
  NodeFlags: EnumObject<typeof lpc.NodeFlags>;
  ObjectFlags: EnumObject<typeof lpc.ObjectFlags>;
  SymbolFlags: EnumObject<typeof lpc.SymbolFlags>;
  TypeFlags: EnumObject<typeof lpc.TypeFlags>;
  FlowFlags: FlowFlagsEnum;
  // Internal enum
  CheckFlags: object;
  // Internal enum
  TransformFlags: object;
  // Internal enum
  TypeMapKind: object;
  getDefaultLibFolder: typeof lpc.getDefaultLibFolder;
  createLpcFileHandler: typeof lpc.createLpcFileHandler;
  flattenDiagnosticMessageText: typeof lpc.flattenDiagnosticMessageText;
  // Internal keyword/directive tables: `{ [text]: SyntaxKind }`
  textToKeywordObj: { readonly [text: string]: SyntaxKind };
  textToDirectiveObj: { readonly [text: string]: SyntaxKind };
  LanguageVariant: EnumObject<typeof lpc.LanguageVariant>;
  DiagnosticCategory: EnumObject<typeof lpc.DiagnosticCategory>;
  tsAstViewer: {
    packageName: CompilerPackageNames;
    /** Raw text of the efun headers, keyed by their virtual path. */
    libFileTexts: { [name: string]: string | undefined };
    cachedSourceFiles: { [name: string]: SourceFile | undefined };
  };
  version: string;
  getLeadingCommentRanges: typeof lpc.getLeadingCommentRanges;
  getTrailingCommentRanges: typeof lpc.getTrailingCommentRanges;
}

export type Node = lpc.Node;
export type Type = lpc.Type;
export type Signature = lpc.Signature;
export type SourceFile = lpc.SourceFile & {
  /** @internal */
  parseDiagnostics?: Diagnostic[];
};
export type Symbol = lpc.Symbol;
export type Program = lpc.Program;
export type TypeChecker = lpc.TypeChecker & {
  /** @internal The LPC checker exposes `typeToString` through this wrapper. */
  writeType(type: Type, enclosingDeclaration?: Node): string;
};
export type CompilerOptions = lpc.CompilerOptions;
export type ScriptTarget = lpc.ScriptTarget;
export type ScriptKind = lpc.ScriptKind;
export type NodeFlags = lpc.NodeFlags;
export type ObjectFlags = lpc.ObjectFlags;
export type SymbolFlags = lpc.SymbolFlags;
export type TypeFlags = lpc.TypeFlags;
export type SyntaxKind = lpc.SyntaxKind;
export type CompilerHost = lpc.CompilerHost & {
  /** @internal */
  createDirectory(path: string): void;
  /** @internal */
  onAllFilesNeedReparse(fileNames: string[]): void;
  /** @internal */
  getParseableFiles(): ReadonlySet<string> | undefined;
};
export type CommentRange = lpc.CommentRange;
export type Diagnostic = lpc.Diagnostic;
export type LanguageVariant = lpc.LanguageVariant;
