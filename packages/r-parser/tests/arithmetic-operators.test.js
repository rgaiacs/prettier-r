import { expect, test } from 'vitest';

import { RLexer } from "r-parser/lex.js";

test('1 + 1', () => {
  let lexingResult = RLexer.tokenize('1 + 1');
  console.log(lexingResult)
  expect(1).toBe(1);
});