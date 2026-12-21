---
title: 'Recuperación y balance metalúrgico en flotación'
description: 'Cómo calcular la recuperación y la razón de concentración de un circuito de flotación con solo tres leyes, y automatizarlo en Python.'
pubDate: 2026-12-18
tags: ['metalurgia', 'minería', 'python']
trabajo: ['wills-mineral-processing']
cover: ../../assets/covers/flotacion.svg
coverAlt: 'Burbujas translúcidas ascendiendo sobre un fondo índigo oscuro'
---

En una planta de flotación, la pregunta diaria es: **¿cuánto del metal que entra termina en el concentrado?** Con solo tres leyes se puede responder.

![Diagrama de una celda de flotación con alimentación, concentrado y relave](../../assets/figures/flotacion.svg)

## Las fórmulas

Sean $f$, $c$ y $t$ las leyes de la alimentación, el concentrado y el relave. La **recuperación** metalúrgica sale del balance de masa y de metal:

$$
R = \frac{c\,(f - t)}{f\,(c - t)} \times 100
$$

y la **razón de concentración** (cuántas toneladas de alimentación hacen falta por tonelada de concentrado) es:

$$
K = \frac{F}{C} = \frac{c - t}{f - t}
$$

## Ejemplo numérico

Para una alimentación de 1 000 t/d con $f = 1{,}20\,\%$ Cu, $c = 25{,}0\,\%$ y $t = 0{,}15\,\%$:

- $R = \dfrac{25{,}0\,(1{,}20-0{,}15)}{1{,}20\,(25{,}0-0{,}15)} \approx 88{,}0\,\%$
- $K = \dfrac{25{,}0-0{,}15}{1{,}20-0{,}15} \approx 23{,}7$

| Corriente | Masa (t/d) | Ley Cu (%) | Cu contenido (t/d) |
| --- | ---: | ---: | ---: |
| Alimentación | 1 000,0 | 1,20 | 12,00 |
| Concentrado | 42,3 | 25,00 | 10,56 |
| Relave | 957,7 | 0,15 | 1,44 |

El cobre que entra (12,00 t) es igual al que sale (10,56 + 1,44 t): el balance cierra.

## Automatizarlo en Python

```python
def flotacion(f: float, c: float, t: float, alimentacion: float = 1000.0) -> dict:
    """Recuperación, razón de concentración y masas. Leyes en %."""
    K = (c - t) / (f - t)
    R = c * (f - t) / (f * (c - t)) * 100
    conc = alimentacion / K
    return {
        "recuperacion_%": round(R, 1),
        "razon_concentracion": round(K, 2),
        "concentrado_t": round(conc, 1),
        "relave_t": round(alimentacion - conc, 1),
    }

print(flotacion(f=1.20, c=25.0, t=0.15))
```

> [!WARNING]
> La fórmula de las tres leyes es muy sensible cuando $f$ está cerca de $t$: un error pequeño en el análisis del relave cambia mucho la recuperación calculada.

En la práctica las leyes tienen error de muestreo y análisis, así que lo interesante es propagar esa incertidumbre. Eso lo dejamos para un próximo post.
