import { createToken, Lexer } from "chevrotain";

export const WhiteSpace = createToken({
  name: "WhiteSpace",
  pattern: /\s+/,
  group: Lexer.SKIPPED,
});

export const Integer = createToken({ name: "Integer", pattern: /0|[1-9]\d*/ });

export const Float = createToken({ name: "Float", pattern: /\d+\.\d+/ });

export const AdditionOperator = createToken({
  name: "AdditionOperator",
  pattern: /\+/,
});
export const SubtractionOperator = createToken({
  name: "SubtractionOperator",
  pattern: /-/,
});
export const MultiplicationOperator = createToken({
  name: "MultiplicationOperator",
  pattern: /\*/,
});
export const DivisionOperator = createToken({
  name: "DivisionOperator",
  pattern: /\//,
});
export const ExponentiationOperator = createToken({
  name: "ExponentiationOperator",
  pattern: /\^/,
});
export const ModulusOperator = createToken({
  name: "ModulusOperator",
  pattern: /%%/,
});
export const IntegerDivisionOperator = createToken({
  name: "IntegerDivisionOperator",
  pattern: /%\/%/,
});

export const allTokens = [
  WhiteSpace,
  Integer,
  Float,
  ModulusOperator,
  ExponentiationOperator,
  IntegerDivisionOperator,
  DivisionOperator,
  MultiplicationOperator,
  SubtractionOperator,
  AdditionOperator,
];

export const RLexer = new Lexer(allTokens);

export default function lex(inputText) {
  const lexingResult = RLexer.tokenize(inputText);

  if (lexingResult.errors.length > 0) {
    throw Error("Sad Sad Panda, lexing errors detected");
  }

  return lexingResult;
}
