# Architecture standards

Rules for where code lives, how layers depend on each other and how data flows through esp-buyer-website. For code-level rules, see [CODING_STANDARDS.md](./CODING_STANDARDS.md).

## General

- Components should not contain business rules; they should focus on presentation and delegate presentation logic to smart components or dedicated modules.

- Contracts should be explicit and clearly defined between layers, ensuring that each layer knows exactly what to expect and what it can provide.

- Components should only know about the data they receive through props and context.
