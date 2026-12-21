---
title: 'Regresión lineal desde cero con NumPy'
description: 'Implementamos mínimos cuadrados ordinarios paso a paso, sin scikit-learn, para entender qué hace realmente el modelo.'
pubDate: 2026-12-10
tags: ['ciencia de datos', 'python']
trabajo: ['ibm-data-science']
cover: ../../assets/covers/regresion.svg
coverAlt: 'Puntos dispersos con una recta de ajuste sobre un fondo índigo'
---

Antes de usar `LinearRegression()` conviene saber qué ocurre por dentro. La regresión lineal busca la recta que mejor describe la relación entre una variable predictora y una respuesta.

![Dispersión de puntos con la recta de ajuste ŷ = β₀ + β₁x](../../assets/figures/regresion.svg)

## La matemática

Con una matriz de diseño $X$ (con una columna de unos para el intercepto) y un vector de respuestas $y$, los mínimos cuadrados minimizan la suma de los residuos al cuadrado:

$$
\hat{\beta} = \arg\min_{\beta}\ \lVert y - X\beta \rVert^2
\quad\Longrightarrow\quad
\hat{\beta} = (X^\top X)^{-1} X^\top y
$$

## La implementación

```python
import numpy as np

def ajustar_ols(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    """Devuelve [beta0, beta1] por mínimos cuadrados."""
    X = np.column_stack([np.ones_like(x), x])
    # lstsq es más estable numéricamente que invertir X'X
    beta, *_ = np.linalg.lstsq(X, y, rcond=None)
    return beta

rng = np.random.default_rng(42)
x = rng.uniform(0, 10, size=50)
y = 2.0 + 1.5 * x + rng.normal(0, 1, size=50)

beta0, beta1 = ajustar_ols(x, y)
print(f"y = {beta0:.2f} + {beta1:.2f}x")
```

> [!TIP]
> Usamos `np.linalg.lstsq` en lugar de calcular la inversa a mano: es más estable cuando las columnas están correlacionadas.

## ¿Qué tan bueno es el ajuste?

| Métrica | Fórmula | Cómo leerla |
| --- | --- | --- |
| MAE | $\frac{1}{n}\sum \lvert y_i-\hat y_i\rvert$ | Error medio, en las unidades de $y$ |
| RMSE | $\sqrt{\frac{1}{n}\sum (y_i-\hat y_i)^2}$ | Penaliza más los errores grandes |
| $R^2$ | $1-\frac{SS_{res}}{SS_{tot}}$ | Proporción de varianza explicada |

Con estas tres métricas ya puedes juzgar si el modelo es razonable o si necesitas más variables.
