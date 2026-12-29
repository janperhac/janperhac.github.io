---
title: "ProverSLD"
description: "Interactive visualizer for teaching SLD resolution in Prolog and first-order logic. It shows the full SLD tree step by step, linked to a table of the derivation."
url: "https://proversld.vercel.app/"
paper: "https://ceur-ws.org/Vol-4311/PEG_regular_06.pdf"
image: "../../assets/tools/proversld-tree.png"
imageDark: "../../assets/tools/proversld-tree-dark.png"
imageAlt: "ProverSLD with the SLD tree of a Prolog query on the left and the resolution table on the right"
facts:
  - label: "Topics"
    value: "SLD resolution, unification, logic programming, clausal form"
  - label: "Used in"
    value: "Logic for Informaticians, Technical University of Košice"
  - label: "Authors"
    value: "Ján Perháč, Patrik Čmil, Samuel Novotný"
  - label: "Languages"
    value: "English, Slovak"
order: 4
---

## What it offers

- **Two input languages.** Formulas of first-order logic, or a Prolog program with a query.
- **Step-by-step SLD tree.** Successful and failed branches are distinguished by colour.
- **Linked resolution table.** Each step shows the clauses used and the unification.
- **Search strategies.** Depth-first and breadth-first search, with support for cut and negation as failure.
- **LaTeX export.** Code can be generated for both the tree and the table.

![ProverSLD transformation of a first-order formula into clausal form](../../assets/tools/proversld-transformation.png)
![ProverSLD transformation of a first-order formula into clausal form](../../assets/tools/proversld-transformation-dark.png)
*Every step of the transformation from a first-order formula to a set of clauses.*

## In teaching

ProverSLD was used in lectures on logic programming in the course Logic for Informaticians at TUKE. In a study with 19 students in 2026, they most often appreciated the clear SLD tree and its connection to the table. The tool was presented at [PEG 2026](/talks/peg-2026-proversld).

## Read more

- [ProverSLD: An interactive visualizer for teaching SLD resolution in Prolog and first-order logic](/publications/proversld-interactive-visualizer)
