# Prettier R

[Prettier](https://prettier.io/) is an opinionated code formatter that enforces a consistent style by parsing your code and re-printing it with its own rules. This project provides a [Prettier plugin] for the programming language [R].

## How it works

A [Prettier plugin] parses the source code of the target language into a traversable data structure, usually an abstract syntax tree (AST), and prints out the data in a "pretty" style.

[`prettier-r`] uses [`r-parser`] that implements a parser for the the programming language [R] using [Chevrotain](https://github.com/SAP/chevrotain). This way, [`prettier-r`] has **no additional runtime pre-requisites** and can be used inside a browser.

[`prettier-r`]: ./packages/prettier-r
[`r-parser`]: ./packages/r-parser
[Prettier plugin]: https://prettier.io/docs/plugins
[R]: https://www.r-project.org/
