# WORLD FREESTYLE FANTASY (WFF) - MVP funcional

MVP funcional para una plataforma de predicciones de freestyle estilo sportsbook, con moneda virtual interna (Coins), ranking competitivo, premios y comunidad.

## Incluye

- Frontend funcional sin dependencias en `frontend/`
- API backend básica en Python en `backend/server.py`
- Módulos: Inicio, Eventos, Predicciones, Ranking, Premios, Coins, Comunidad, Perfil
- Datos iniciales de eventos de freestyle y sección inspirada en batallas de gallos en Chile y Red Bull

## Estructura

- `frontend/index.html`: layout general y navegación.
- `frontend/styles.css`: diseño responsive estilo dark + cards.
- `frontend/app.js`: lógica de negocio completa (coins, jugadas, ranking, canjes, perfil).
- `backend/server.py`: API mínima (`/api/health`, `/api/info`).

## Ejecutar

### Opción rápida (solo frontend)

Desde la raíz del proyecto:

```powershell
python -m http.server 8080
```

Luego abrir:

- `http://127.0.0.1:8080/frontend/`

### Opción completa (frontend + backend)

Terminal 1 (backend):

```powershell
cd backend
python server.py
```

Terminal 2 (frontend):

```powershell
python -m http.server 8080
```

URLs:

- Frontend: `http://127.0.0.1:8080/frontend/`
- API health: `http://127.0.0.1:8081/api/health`
- API info: `http://127.0.0.1:8081/api/info`

## Flujo de juego implementado

1. Comprar coins.
2. Elegir evento.
3. Crear predicción (simple/media/avanzada).
4. Confirmar jugada.
5. Evaluación simulada con puntaje.
6. Actualización de ranking.
7. Canje de premios.

## Nota legal/económica

- Coins son virtuales y no convertibles en dinero.
- Modelo orientado a entretenimiento competitivo.
- En la distribución económica propuesta (65/6/12/10/22) la suma da 115%; ajustar porcentajes antes de producción.

## Siguientes pasos recomendados

- Reemplazar imágenes por material con licencia/propiedad autorizada.
- Integrar pagos reales para coins (Webpay u otro).
- Implementar autenticación real y persistencia backend (PostgreSQL).
- Añadir panel admin para gestionar eventos, cierres y resultados.
