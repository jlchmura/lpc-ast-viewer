import { useEffect, useState } from "react";
import {
  FactoryCodeGenerator,
  getFactoryCodeGenerator,
  isSyntheticGlobalInclude,
  Node,
  SourceFile,
} from "../compiler/index.js";
import { CompilerState } from "../types/index.js";
import { Box } from "../utils/index.js";
import { CodeEditor } from "./CodeEditor.js";
import { Spinner } from "./Spinner.js";

// todo: Move out getting the code generation function from this class (need to start loading it sooner than what's done here)

export interface FactoryCodeEditorProps {
  compiler: CompilerState;
  theme: "light" | "dark";
  showEfunDefinitions: boolean;
}

export function FactoryCodeEditor(props: FactoryCodeEditorProps) {
  const [factoryCodeGenerator, setFactoryCodeGenerator] = useState<Box<FactoryCodeGenerator> | false | undefined>();

  useEffect(() => {
    setFactoryCodeGenerator(undefined);

    getFactoryCodeGenerator(props.compiler.packageName).then((factoryCodeGenerator) => {
      setFactoryCodeGenerator(new Box(factoryCodeGenerator));
    }).catch((err) => {
      console.error(err);
      setFactoryCodeGenerator(false);
    });
  }, [props.compiler.packageName]);

  if (factoryCodeGenerator == null) {
    return <Spinner />;
  }
  if (factoryCodeGenerator === false) {
    return <div className={"errorMessage"}>Error loading factory code. Please refresh the page to try again.</div>;
  }

  return (
    <CodeEditor
      id="factoryCodeEditor"
      text={getText()}
      readOnly={true}
      theme={props.theme}
    />
  );

  function getText() {
    if (factoryCodeGenerator == null || factoryCodeGenerator === false) {
      return "";
    }

    return factoryCodeGenerator.value(props.compiler.api, getNodeForFactoryCode());
  }

  /**
   * The parser injects the efun header as a zero-width `#include` at the top of every
   * source file. The tree hides it unless "Show efun definitions" is on, so do the same
   * here, otherwise the factory code always starts with an unhandled IncludeDirective.
   */
  function getNodeForFactoryCode(): Node {
    const { api, selectedNode, sourceFile } = props.compiler;
    if (props.showEfunDefinitions || selectedNode !== sourceFile) {
      return selectedNode;
    }
    const statements = sourceFile.statements.filter((s) => !isSyntheticGlobalInclude(api, s));
    if (statements.length === sourceFile.statements.length) {
      return sourceFile;
    }
    // A view of the source file with only the user's statements; everything else is inherited.
    return Object.create(sourceFile, { statements: { value: statements } }) as SourceFile;
  }
}
