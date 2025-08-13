import { createToken, Lexer } from "chevrotain";

const WhiteSpace = createToken({
  name: "WhiteSpace",
  pattern: /\s+/,
  group: Lexer.SKIPPED,
});


const Integer = createToken({ name: "Integer", pattern: /0|[1-9]\d*/ });

const Float = createToken({ name: "Float", pattern: /\d+\.\d+/ });

const AdditionOperator = createToken({ name: "AdditionOperator", pattern: /\+/ });
const SubtractionOperator = createToken({ name: "SubtractionOperator", pattern: /-/ });
const MultiplicationOperator = createToken({ name: "MultiplicationOperator", pattern: /\*/ });
const DivisionOperator = createToken({ name: "DivisionOperator", pattern: /\// });
const ExponentiationOperator = createToken({ name: "ExponentiationOperator", pattern: /\^/ });
const ModulusOperator = createToken({ name: "ModulusOperator", pattern: /%%/ });
const IntegerDivisionOperator = createToken({ name: "IntegerDivisionOperator", pattern: /%\/%/ });

let allTokens = [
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

let RLexer = new Lexer(allTokens);

export default RLexer;