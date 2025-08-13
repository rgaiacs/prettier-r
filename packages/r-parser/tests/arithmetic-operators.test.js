import { assert, test } from "vitest";

import { tokenMatcher } from "chevrotain";

import {
  RLexer,
  Integer,
  AdditionOperator,
  DivisionOperator,
  IntegerDivisionOperator,
  MultiplicationOperator,
  SubtractionOperator,
  ExponentiationOperator,
} from "r-parser/lex.js";

test("1 + 1", () => {
  const lexingResult = RLexer.tokenize("1 + 1");

  assert.isEmpty(lexingResult.errors);

  const tokens = lexingResult.tokens;
  assert.lengthOf(tokens, 3);

  assert.equal(tokens[0].image, "1");
  assert.equal(tokens[1].image, "+");
  assert.equal(tokens[2].image, "1");

  assert.isTrue(tokenMatcher(tokens[0], Integer));
  assert.isTrue(tokenMatcher(tokens[1], AdditionOperator));
  assert.isTrue(tokenMatcher(tokens[2], Integer));
});
