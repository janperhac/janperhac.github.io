---
title: "Type Theory"
institution: "Technical University of Košice"
description: "How type systems describe programs, prevent errors, and connect programming with logic. Students move from the λ-calculus to dependent types and verify their proofs in Rocq."
roles: ["Lectures", "Lab sessions"]
external_url: "https://kurzy.kpi.fei.tuke.sk/tt/"
image: "../../assets/teaching/pair-swap-typing.png"
imageDark: "../../assets/teaching/pair-swap-typing-dark.png"
imageAlt: "Typing derivation of a function that swaps the components of a pair in the simply typed lambda calculus"
showImage: false
facts:
  - label: "Topics"
    value: "λ-calculus, operational semantics, type systems, type reconstruction, polymorphism, dependent types"
  - label: "Tools"
    value: "Rocq Prover, Rocq Game"
  - label: "Materials"
    value: "Online, in Slovak"
order: 1
---

## A sample proof

Function composition is well typed in the simply typed λ-calculus. The derivation is read from the bottom up, with $\Gamma = f:B\to C,\; g:A\to B,\; x:A$.

$$
\dfrac{\rule[-0.45em]{0pt}{1.5em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\dfrac{\rule[-0.45em]{0pt}{1.5em}f:B\to C\in\Gamma}{\rule[-0.45em]{0pt}{1.5em}\Gamma\vdash f:B\to C}\rlap{$\;{\scriptsize\textsf{(T-Var)}}$}\hspace{4.2em}\dfrac{\rule[-0.45em]{0pt}{1.5em}\dfrac{\rule[-0.45em]{0pt}{1.5em}g:A\to B\in\Gamma}{\rule[-0.45em]{0pt}{1.5em}\Gamma\vdash g:A\to B}\rlap{$\;{\scriptsize\textsf{(T-Var)}}$}\hspace{4.2em}\dfrac{\rule[-0.45em]{0pt}{1.5em}x:A\in\Gamma}{\rule[-0.45em]{0pt}{1.5em}\Gamma\vdash x:A}\rlap{$\;{\scriptsize\textsf{(T-Var)}}$}}{\rule[-0.45em]{0pt}{1.5em}\Gamma\vdash g\;x:B}\rlap{$\;{\scriptsize\textsf{(T-App)}}$}}{\rule[-0.45em]{0pt}{1.5em}\Gamma\vdash f\,(g\;x):C}\rlap{$\;{\scriptsize\textsf{(T-App)}}$}}{\rule[-0.45em]{0pt}{1.5em}f:B\to C,\;g:A\to B\vdash\lambda x{:}A.\,f\,(g\;x):A\to C}\rlap{$\;{\scriptsize\textsf{(T-Abs)}}$}}{\rule[-0.45em]{0pt}{1.5em}f:B\to C\vdash\lambda g{:}A\to B.\,\lambda x{:}A.\,f\,(g\;x):(A\to B)\to A\to C}\rlap{$\;{\scriptsize\textsf{(T-Abs)}}$}}{\rule[-0.45em]{0pt}{1.5em}\vdash\lambda f{:}B\to C.\,\lambda g{:}A\to B.\,\lambda x{:}A.\,f\,(g\;x):(B\to C)\to(A\to B)\to A\to C}\rlap{$\;{\scriptsize\textsf{(T-Abs)}}$}\hphantom{\;{\scriptsize\textsf{(T-Abs)}}}
$$

Read as logic, the type $(B\to C)\to(A\to B)\to(A\to C)$ says that implication is transitive, and the program is its proof. This is the **Curry–Howard correspondence**. In Rocq, the same proof takes a few tactics:

```coq
Theorem composition : forall A B C : Prop,
  (B -> C) -> (A -> B) -> (A -> C).
Proof.
  intros A B C f g x.
  apply f. apply g. exact x.
Qed.
```

## What students learn

- To explain what type systems do and how they shape the design of programming languages.
- To evaluate terms of the untyped and simply typed λ-calculus.
- To apply the rules of operational semantics and construct typing derivations.
- To prove basic properties of type systems, especially progress and type preservation.
- To formalize definitions and theorems in Rocq and prove them with tactics.

## Course outline

1. A simple language of numbers and Booleans, and the untyped λ-calculus
2. Church encodings and recursion
3. Simply typed λ-calculus
4. Product and sum types, lists, and recursive types
5. Type reconstruction
6. System F and let-polymorphism
7. Type operators and dependent types
8. Curry–Howard correspondence

## Proofs in Rocq

The lectures and exercises are complemented by materials on the Rocq Prover, from functional programming and first proofs to the metatheory of the simply typed λ-calculus. Students can practise directly in the browser with [Rocq Game](/tools/rocq-game).

![Rocq Game workspace with a proof script and the current goal](../../assets/tools/rocq-game-workspace.jpg)
![Rocq Game workspace with a proof script and the current goal](../../assets/tools/rocq-game-workspace-dark.jpg)
*Rocq Game organizes proof exercises into worlds and levels.*

The course is being modernized within a [KEGA project on type theory education](/projects/type-theory-education), which I lead.
