<template>
  <header class="bg-white border-b border-neutral-200 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo e Nome -->
        <div class="flex items-center gap-3">
          <CalendarDaysIcon class="w-8 h-8 text-primary-600" />
          <NuxtLink to="/" class="text-xl font-bold text-neutral-900">
            AgendaFácil
          </NuxtLink>
        </div>

        <!-- Navegação e Ações -->
        <div class="flex items-center gap-6">
          <template v-if="user">
            <!-- Menu do Usuário Logado -->
            <div class="flex items-center gap-4">
              <span class="text-sm text-neutral-600">
                {{ user.email }}
              </span>
              <BaseButton
                variant="outline"
                size="sm"
                @click="handleLogout"
              >
                Sair
              </BaseButton>
            </div>
          </template>

          <template v-else>
            <!-- Botões para Usuário Não Logado -->
            <NuxtLink to="/login">
              <BaseButton variant="ghost" size="sm">
                Entrar
              </BaseButton>
            </NuxtLink>
          </template>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { CalendarDaysIcon } from '@heroicons/vue/24/outline'

const { user, logout } = useAuth()

const handleLogout = async () => {
  try {
    await logout()
  } catch (error) {
    console.error('Erro ao sair:', error)
  }
}
</script>
