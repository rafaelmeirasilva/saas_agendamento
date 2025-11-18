<template>
  <div id="login-page" class="min-h-screen flex">
    <!-- Coluna Esquerda - Formulário -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
      <LoginForm />
    </div>

    <!-- Coluna Direita - Branding -->
    <div class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 to-primary-800 items-center justify-center p-12">
      <div class="max-w-lg text-white">
        <div class="mb-8">
          <CalendarDaysIcon class="w-16 h-16 mb-4" />
          <h1 class="text-5xl font-bold mb-4">AgendaFácil</h1>
          <p class="text-xl text-primary-100">
            Sua solução completa para gerenciamento de agendamentos
          </p>
        </div>

        <div class="space-y-6">
          <div class="flex items-start gap-4">
            <CheckCircleIcon class="w-6 h-6 text-primary-200 flex-shrink-0 mt-1" />
            <div>
              <h3 class="text-lg font-semibold mb-1">Organize seus compromissos</h3>
              <p class="text-primary-100">Gerencie todos os seus agendamentos em um só lugar</p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <CheckCircleIcon class="w-6 h-6 text-primary-200 flex-shrink-0 mt-1" />
            <div>
              <h3 class="text-lg font-semibold mb-1">Notificações inteligentes</h3>
              <p class="text-primary-100">Nunca mais perca um compromisso importante</p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <CheckCircleIcon class="w-6 h-6 text-primary-200 flex-shrink-0 mt-1" />
            <div>
              <h3 class="text-lg font-semibold mb-1">Acesso em qualquer lugar</h3>
              <p class="text-primary-100">Sincronize seus dados em todos os dispositivos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CalendarDaysIcon, CheckCircleIcon } from '@heroicons/vue/24/outline'

definePageMeta({
  layout: false
})
</script>
