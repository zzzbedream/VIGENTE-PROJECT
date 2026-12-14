# Vigente — Sistema de Gestión de la Calidad (SGC)

> **Nota, 14 de diciembre de 2026.** Este sistema se escribió en junio de 2026 para un diseño
> anterior: crédito al consumo, con foco en inclusión financiera. Hoy Vigente es un motor de
> crédito que integran plataformas: presta solo con garantía y corre en testnet. Los estándares de
> protección al cliente se conservan como referencia para esas plataformas.

Marco de calidad total para una startup de inclusión financiera responsable. No
es marketing de impacto: son estándares verificables, controles operativos y
gates por release. Construido para que un financiador (SCF, CAF, SDF) o un socio
(un protocolo de préstamo, un agregador de datos) pueda auditar que el proyecto protege al usuario final.

## Estructura

| Documento | Capa | Qué cubre |
|---|---|---|
| [CLIENT_PROTECTION.md](CLIENT_PROTECTION.md) | Marco | Los 8 estándares de protección al cliente (Cerise+SPTF) aplicados a Vigente |
| [IMPACT_MEASUREMENT.md](IMPACT_MEASUREMENT.md) | Marco | Teoría del Cambio, métricas IRIS+, mapeo ODS, métricas no-vanity |
| [AI_FAIRNESS.md](AI_FAIRNESS.md) | Marco | Riesgos del scoring algorítmico y mitigaciones de equidad/explicabilidad |
| [DPIA_TEMPLATE.md](DPIA_TEMPLATE.md) | Operativo | Evaluación de impacto en protección de datos (Ley 21.719) |
| [COMPLAINTS_CHANNEL.md](COMPLAINTS_CHANNEL.md) | Operativo | Canal de quejas + revisión humana (CP7) |
| [RELEASE_QUALITY_GATES.md](RELEASE_QUALITY_GATES.md) | Operativo | Checklist obligatorio por release |
| [INCIDENT_LOG.md](INCIDENT_LOG.md) | Operativo | Registro de incidentes con SLA |

## Principio rector

El valor social **es** el motor de ingresos (Creación de Valor Compartido,
Porter & Kramer): cada score que habilita crédito justo genera un fee y a la vez
reduce la exclusión. La calidad no es un costo añadido — es la condición para que
el producto sea legítimo y sostenible más allá del grant.

## Marcos de referencia adoptados

- **Cerise+SPTF** — Client Protection Standards + Universal Standards for Social
  and Environmental Performance Management (sustituyen a la Smart Campaign).
- **IRIS+ (GIIN)** — set de Inclusión Financiera (co-desarrollado con SPTF).
- **Ley 21.719 (Chile)** — protección de datos personales y decisiones automatizadas.
- **Algorithmic fairness** — equal opportunity, demographic parity, disparate impact.
- **ODS** 1 / 5 / 8 / 10.

Ver el roadmap vigente en [../../README.md](../../README.md), sección *Status and roadmap*.
