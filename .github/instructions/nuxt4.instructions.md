---
applyTo: '**'
---

# Guia de Projeto — Nuxt 4 (estrutura + padrões de código)

⚠️ **Atenção**  
Este documento é um **guia baseado em boas práticas e na documentação oficial**.  
**Sempre siga as orientações do desenvolvedor responsável pelo projeto.**  
Não é uma regra imutável — serve como referência para manter consistência, legibilidade e escalabilidade.

---

## 1) Estrutura de pastas (Nuxt 4)

Sempre respeitar a estrutura abaixo ao criar **novos arquivos/pastas**:

my-nuxt-app/
├─ app/
│ ├─ assets/ # fontes, ícones, imagens processadas, CSS global (se necessário)
│ ├─ components/ # componentes de UI (pequenos, reusáveis, sem lógica de dados)
│ ├─ composables/ # funções reativas (useX) e estados compartilhados (useState)
│ ├─ layouts/ # layouts de páginas (header/footer etc.)
│ ├─ middleware/ # middlewares de rota (auth, guards, etc.)
│ ├─ pages/ # rotas baseadas em arquivos
│ ├─ plugins/ # registros de libs (client/server), injeções de dependência
│ ├─ utils/ # funções puras e helpers sem reatividade
│ ├─ app.vue # shell do app
│ ├─ app.config.ts # configurações do app
│ └─ error.vue # página de erro global
├─ content/ # opcional - conteúdo estático/MD
├─ public/ # arquivos estáticos servidos como raiz (/)
├─ shared/
│ ├─ types/ # tipos globais TypeScript (contratos, DTOs, entidades)
│ └─ constants/ # constantes e enums globais
├─ server/
│ ├─ api/ # rotas server (ex: server/api/users.get.ts)
│ ├─ middleware/ # middlewares server-side Nitro
│ └─ plugins/ # plugins server-side
├─ tailwind.config.ts # tema e tokens de design
├─ nuxt.config.ts
└─ .env


> **Sobre `types`**  
> - **Projetos pequenos** → pode manter em `app/types`.  
> - **Projetos médios/grandes ou com backend** → prefira `shared/types` fora do `app/` para facilitar compartilhamento.

---

## 2) Princípios de arquitetura

1. **Componentizar ao máximo**  
   - Componentes pequenos, coesos e reusáveis.  
   - Nada de lógica de dados dentro de componentes — use **composables**.
   - Ao criar componentes, faça com ID fixo para evitar problemas de hidrataçao

2. **Composables para lógica de domínio**  
   - `/app/composables/useX.ts` → busca de dados, regras de negócio, orquestração.  
   - Componente apenas consome o composable.

3. **Responsabilidade única**  
   - Um arquivo faz **uma única coisa bem feita**. Se crescer, quebre.

4. **Tipos corretos**  
   - Sempre tipar props, emits, retornos, estados e contratos de API.  
   - Evitar `any`; preferir tipagem explícita.

5. **Sempre TypeScript**  
   - `lang="ts"` nos componentes Vue.  
   - Tipos globais no `/shared/types` ou `app/types`.

6. **Padrão de camadas**  
   - **UI (`components`)** → **Composables (`composables`)** → **Acesso a dados (`server/api` ou SDK)**.

---
## Regras de nomenclatura

- **Componentes Vue (`/app/components`)** → **PascalCase**  
  Ex.: `UserCard.vue`, `AuthButton.vue`

- **Páginas (`/app/pages`)** → **minúsculas sem traços**, usar apenas letras e, se necessário, subpastas para organizar  
  Ex.: `login.vue`, `profile.vue`, `settings.vue`  
  Se precisar separar por contexto:  

	/app/pages/admin/dashboard.vue
	/app/pages/admin/users.vue


- **Layouts (`/app/layouts`)** → **PascalCase**  
Ex.: `DefaultLayout.vue`, `AdminLayout.vue`

Atençao: Para usar o layout basta envolver o componente na tag NuxtLayout

- **Composables (`/app/composables`)** → prefixo `use` + PascalCase  
Ex.: `useAuth.ts`, `useCart.ts`

- **Middlewares (`/app/middleware`)** → camelCase  
Ex.: `authGuard.ts`, `isAdmin.ts`

- **Utils (`/app/utils`)** → camelCase  
Ex.: `formatDate.ts`, `calculateTotal.ts`

- **Tipos (`/shared/types` ou `app/types`)** → PascalCase para nomes de interfaces ou DTOs  
Ex.: `UserDTO.ts`, `ProductDTO.ts`

**Sempre use imports explicitos para cada arquivo, evitando auto-imports.**

---

## 3) Pinia Store e DevTools

### Configuração do Pinia

O Pinia deve estar configurado no `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  // ...
})
```

### Plugin de Inicialização dos Stores

Para garantir que o **Pinia DevTools** reconheça todos os stores, é necessário inicializá-los em um plugin client-side.

**Arquivo:** `/app/plugins/initStores.client.ts`

```typescript
export default defineNuxtPlugin(async (nuxtApp) => {
  // Inicializa todos os stores para que o Pinia DevTools possa reconhecê-los
  const userStore = useUserStore()
  const agendamentoStore = useAgendamentoStore()
  // Adicione aqui outros stores conforme necessário
  
  // Aguarda o próximo tick para garantir que tudo está inicializado
  await nextTick()
  
  const user = useSupabaseUser()

  if (user.value) {
    await userStore.fetchProfile()
  }

  // Observa mudanças no usuário
  watch(user, async (newUser) => {
    if (newUser) {
      await userStore.fetchProfile()
    } else {
      userStore.clearProfile()
    }
  })
})
```

### Por que isso é necessário?

1. **Pinia DevTools**: O DevTools do Pinia só reconhece stores que foram inicializados antes dele carregar
2. **Lazy Loading**: Stores em Nuxt são carregados apenas quando usados pela primeira vez
3. **Solução**: Inicializar todos os stores em um plugin garante que eles estejam disponíveis para debug

### Troubleshooting

**Problema**: Pinia DevTools mostra "no data" ou stores não aparecem

**Solução**:
1. Verifique se todos os stores estão sendo inicializados no plugin
2. Reinicie o servidor de desenvolvimento (`npm run dev`)
3. Faça hard refresh no navegador (Ctrl+Shift+R)
4. Verifique se `@pinia/nuxt` está instalado e configurado

---

## 4) Padrão de Logs para Console (Debug)

Para facilitar o debug e tornar os logs mais didáticos e fáceis de identificar, siga este padrão:

### Estrutura dos Logs

**Formato:**
```typescript
console.log('[emoji] [Contexto] Mensagem descritiva')
```

### Emojis por Categoria

#### **Inicialização e Setup**
- 🔵 **Início de processos**: Quando um componente/função é inicializado
- 🏁 **Finalização**: Quando um processo termina com sucesso
- ⚙️ **Configuração**: Ajustes e configurações

```typescript
console.log('🔵 [AgendamentoManager] Iniciando...')
console.log('⚙️ [Config] Configurando tema...')
console.log('🏁 [Setup] Inicialização completa')
```

#### **Dados e Estados**
- 📅 **Agendamentos/Datas**: Operações relacionadas a datas
- 👤 **Usuário/Perfil**: Dados de usuário e autenticação
- 🏥 **Store/Estado**: Mudanças de estado no store
- 💾 **Cache**: Operações de cache (leitura/escrita)
- 📦 **Dados carregados**: Quando dados são recebidos

```typescript
console.log('📅 [Store] Buscando agendamentos de 2025-12-14 até 2025-12-20')
console.log('👤 [ProfissionalInfo] User ID:', userId)
console.log('🏥 [Store] setProfissional chamado com ID:', id)
console.log('💾 [Store] Usando agendamentos do cache')
console.log('📦 [API] Profissionais carregados:', profissionais.length)
```

#### **Observadores (Watchers)**
- 👁️ **Watch**: Quando um watcher detecta mudança

```typescript
console.log('👁️ [Watch profissionalId] Mudou para:', novoProfissionalId)
console.log('👁️ [Watch semana] Nova semana selecionada')
```

#### **Status e Feedback**
- ✅ **Sucesso**: Operação completada com sucesso
- ⚠️ **Aviso**: Algo que merece atenção mas não é erro
- ❌ **Erro**: Falhas e problemas
- 🔄 **Processando**: Operação em andamento
- 🗑️ **Remoção/Limpeza**: Quando algo é deletado ou limpo

```typescript
console.log('✅ [AgendamentoManager] Setando profissional ID:', profissional.id)
console.warn('⚠️ [Store] Sem profissionalId definido')
console.error('❌ [API] Erro ao buscar agendamentos:', error)
console.log('🔄 [Upload] Processando arquivo...')
console.log('🗑️ [Store] Cache limpo')
```

#### **Navegação e UI**
- 🔀 **Navegação**: Mudanças de rota/página
- 🎨 **UI/Visual**: Mudanças visuais
- 🖱️ **Interação**: Cliques e eventos do usuário

```typescript
console.log('🔀 [Router] Navegando para /agendamentos')
console.log('🎨 [Theme] Tema alterado para dark')
console.log('🖱️ [Click] Botão Novo clicado')
```

### Exemplos Práticos

#### **Componente AgendamentoManager**
```typescript
onMounted(async () => {
  console.log('🔵 [AgendamentoManager] Iniciando...')
  
  await fetchProfissionais()
  console.log('📦 [AgendamentoManager] Profissionais carregados:', profissionais.value.length)
  
  setTimeout(() => {
    console.log('🔵 [AgendamentoManager] Definindo profissional...')
    
    const userId = userStore.profile?.id
    console.log('👤 [AgendamentoManager] User ID:', userId)
    
    if (profissional) {
      console.log('✅ [AgendamentoManager] Setando profissional ID:', profissional.id)
      agendamentoStore.setProfissional(profissional.id)
    } else {
      console.error('❌ [AgendamentoManager] Nenhum profissional disponível')
    }
  }, 100)
})
```

#### **Store com Cache**
```typescript
const carregarAgendamentosSemana = async () => {
  console.log('📅 [Store] carregarAgendamentosSemana chamado')
  
  const cacheKey = `${profissionalId.value}-${dataInicio}-${dataFim}`
  
  if (cacheAgendamentos.value.has(cacheKey)) {
    console.log('💾 [Store] Usando agendamentos do cache:', cacheKey)
    agendamentos.value = cacheAgendamentos.value.get(cacheKey)!
    return
  }
  
  console.log('📅 [Store] Buscando agendamentos de', dataInicio, 'até', dataFim)
  
  const resultado = await fetchAgendamentosPorProfissional(profissionalId.value, dataInicio, dataFim)
  
  console.log('✅ [Store] Agendamentos recebidos:', resultado.length)
  console.log('💾 [Store] Agendamentos salvos no cache:', cacheKey)
}
```

### Boas Práticas

1. **Sempre inclua o contexto**: `[NomeDoComponente]` ou `[NomeDaFunção]`
2. **Seja descritivo**: Explique o que está acontecendo
3. **Use emojis consistentes**: Mesma categoria = mesmo emoji
4. **Remova logs em produção**: Use apenas em desenvolvimento
5. **Hierarquia de logs**:
   - `console.log()` → informações normais
   - `console.warn()` → avisos (ainda com emoji)
   - `console.error()` → erros críticos (ainda com emoji)

### Dica: Filtrar logs no DevTools

No console do navegador, você pode filtrar por emoji ou contexto:
- Buscar `📅` → mostra apenas logs de agendamentos
- Buscar `[Store]` → mostra apenas logs do store
- Buscar `✅` → mostra apenas sucessos

---



