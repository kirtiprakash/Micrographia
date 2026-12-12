# Contributing to Micrographia

Micrographia welcomes contributions from optics, engineering, biological sciences, mathematics, computing and scientific education.

## Workflow

1. Open an issue describing the laboratory, scientific question, proposed improvement and relevant references.
2. Create a feature branch or fork; keep stable laboratory IDs and existing links intact.
3. Update the relevant registry entry, simulation or shared template rather than duplicating global styles.
4. Run `node tests/check-models.cjs` and perform browser checks at desktop and mobile widths.
5. Submit a pull request explaining the scientific model, assumptions, verification, accessibility checks and sources. Request a relevant subject reviewer before merging.

## Scientific standards

- Introduce the physical or biological question before the mathematics.
- Explain symbols, units and assumptions. Distinguish precision, accuracy, resolution and biological structural fidelity.
- Label synthetic images and model predictions; identify experimental datasets, provenance and licences.
- Provide references to primary literature or authoritative technical documentation.
- State whether a protocol is literature-derived, locally tested or independently reproduced. Never imply that untested recipes have been validated.
- Include appropriate specimen, laser, chemical and institutional safety considerations.
- Validate simulations against analytic limits, numerical reference calculations and experimental data where possible.
- Avoid unsupported priority claims in the historical atlas.

## Design and accessibility

Keep the shared forest-green, warm-white and antique-gold identity, and use the eight existing subject colours for curriculum navigation. Distinguish scientific quantities with labels, line styles or markers as well as colour. Keep plots, equations, symbols, controls and export formats consistent.

## Credit

Contributors should be credited in CONTRIBUTORS.md with their specific contributions and consent. Authorship of any future manuscript should be discussed separately according to actual scholarly contributions; a pull request does not automatically establish paper authorship.
