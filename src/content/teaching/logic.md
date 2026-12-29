---
title: "Logic for Informaticians"
institution: "Technical University of Košice"
description: "Logical systems used in computer science, from propositional and predicate logic to logic programming and non-classical logics. Students build proofs in interactive tools and solve problems in Prolog."
roles: ["Lectures", "Lab sessions"]
external_url: "https://kurzy.kpi.fei.tuke.sk/lpi/"
image: "../../assets/teaching/conjunction-proof.png"
imageDark: "../../assets/teaching/conjunction-proof-dark.png"
imageAlt: "Natural deduction proof that conjunction is commutative"
showImage: false
facts:
  - label: "Topics"
    value: "Propositional and predicate logic, proof calculi, resolution, SAT, logic programming, non-classical logics"
  - label: "Tools"
    value: "Prolog, OnlineProver, Rocq Game, LogicProof, ProverSLD"
  - label: "Materials"
    value: "Online, in Slovak"
order: 2
---

## A sample proof

The law of contraposition: if $\varphi$ implies $\psi$, then the negation of $\psi$ implies the negation of $\varphi$. The proof uses natural deduction, with $\Gamma = \{\varphi\Rightarrow\psi,\; \neg\psi,\; \varphi\}$.

$$
\dfrac{\rule[-0.45em]{0pt}{1.5em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\varphi\Rightarrow \psi\in\Gamma}{\rule[-0.45em]{0pt}{1.5em}\Gamma\vdash \varphi\Rightarrow \psi}\rlap{$\;{\scriptsize\textsf{(Ax)}}$}\hspace{4.2em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\varphi\in\Gamma}{\rule[-0.45em]{0pt}{1.5em}\Gamma\vdash \varphi}\rlap{$\;{\scriptsize\textsf{(Ax)}}$}}{\rule[-0.45em]{0pt}{1.5em}\Gamma\vdash\psi}\rlap{$\;{\scriptsize\textsf{(${\Rightarrow}$E)}}$}\hspace{4.2em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\neg\psi\in\Gamma}{\rule[-0.45em]{0pt}{1.5em}\Gamma\vdash \neg\psi}\rlap{$\;{\scriptsize\textsf{(Ax)}}$}}{\rule[-0.45em]{0pt}{1.5em}\Gamma\vdash\bot}\rlap{$\;{\scriptsize\textsf{($\neg$E)}}$}}{\rule[-0.45em]{0pt}{1.5em}\varphi\Rightarrow \psi,\;\neg\psi\vdash\neg\varphi}\rlap{$\;{\scriptsize\textsf{($\neg$I)}}$}}{\rule[-0.45em]{0pt}{1.5em}\varphi\Rightarrow \psi\vdash\neg\psi\Rightarrow \neg\varphi}\rlap{$\;{\scriptsize\textsf{(${\Rightarrow}$I)}}$}}{\rule[-0.45em]{0pt}{1.5em}\vdash(\varphi\Rightarrow \psi)\Rightarrow (\neg\psi\Rightarrow \neg\varphi)}\rlap{$\;{\scriptsize\textsf{(${\Rightarrow}$I)}}$}\hphantom{\;{\scriptsize\textsf{(T-Abs)}}}
$$

Read from the bottom up, the proof assumes $\varphi\Rightarrow\psi$, $\neg\psi$, and $\varphi$. From these it derives both $\psi$ and $\neg\psi$, which is a contradiction. The proof is valid in both classical and intuitionistic logic.

## What students learn

- To describe the structure of logical systems and the difference between classical and intuitionistic logic.
- To construct proofs in Gentzen-style calculi and use the resolution method.
- To understand the theory behind logic programming, including SLD resolution.
- To solve practical problems in Prolog.
- To work with the principles of linear and modal logics and their uses in computer science.

## Course outline

1. **Propositional logic:** basic concepts, normal forms, deduction calculi, resolution, and the SAT problem
2. **Predicate logic:** language and semantics, deduction calculi and theories, resolution
3. **Logic programming in Prolog:** lists, arithmetic, operators, cut, negation, and backtracking
4. **Non-classical logics:** intuitionistic logic and the Curry–Howard correspondence, linear logic, and modal logics

## Learning by doing

- **Interactive proofs.** During the semester, students complete proofs in [OnlineProver](/tools/onlineprover) and [Rocq Game](/tools/rocq-game).
- **SAT solver competition.** Each student programs a SAT solver, and the solvers compete against each other.
- **Team project.** Teams of four to five students choose a problem, model it with logical rules, and solve it in Prolog.

![Completed natural deduction proof in OnlineProver](../../assets/tools/onlineprover-proof.png)
![Completed natural deduction proof in OnlineProver](../../assets/tools/onlineprover-proof-dark.png)
*Students build such proofs step by step in OnlineProver, which checks each of them.*

![SLD tree of a Prolog query in ProverSLD](../../assets/tools/proversld-tree.png)
![SLD tree of a Prolog query in ProverSLD](../../assets/tools/proversld-tree-dark.png)
*[ProverSLD](/tools/proversld) shows step by step how Prolog searches for an answer.*

Student feedback from the course also helped evaluate [LogicProof](/tools/logicproof) and ProverSLD.
