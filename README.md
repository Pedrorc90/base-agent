# Base Agent

Agente base construido con el [Claude Agent SDK](https://github.com/anthropics/claude-agent-sdk) de Anthropic. Utiliza el modelo **Claude Haiku** y expone una función `runAgent` reutilizable para ejecutar prompts con herramientas de Claude Code.

## Requisitos

- Node.js 18+
- API key de Anthropic

## Configuración

```bash
cp .env.example .env
# Edita .env y añade tu ANTHROPIC_API_KEY
```

## Uso

```bash
# Desarrollo (TypeScript directo)
npm run dev

# Producción
npm run build
npm start
```

## Estructura

```
src/
  agent.ts   # Función runAgent configurable
  index.ts   # Punto de entrada de ejemplo
```

## Personalización

```typescript
import { runAgent } from "./agent.js";

const result = await runAgent("Tu prompt aquí", {
  systemPrompt: "Eres un asistente especializado en...",
  allowedTools: ["Bash", "Glob", "Grep"],
  maxTurns: 5,
});
```
