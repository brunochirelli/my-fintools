# Entity Model

Fintools has no persistent entities: it has no accounts (C-004), stores no investor input or result on a server or in
browser storage (C-005), and runs every calculation in the investor's browser (NFR-007). The only state is the query
string of each calculator's shareable link (FR-010), whose inputs and their rules are specified in UC-001 BR-001 and
BR-008 and in UC-002 BR-001 and BR-006. The theme choice kept in the browser (ADR-003) is a display setting, not an
entity.

## Entity Relationship Diagram

```mermaid
erDiagram
```
