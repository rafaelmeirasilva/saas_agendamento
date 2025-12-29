<template>
  <aside :class="['h-screen bg-white border-r border-neutral-200 flex flex-col transition-all duration-300', isCollapsed ? 'w-16' : 'w-64']">
    <!-- Cabeçalho -->
    <div :class="['border-b border-neutral-200 relative', isCollapsed ? 'p-3' : 'p-6']">
      <div v-if="!isCollapsed" class="flex items-center gap-3">
        <div class="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
          <CalendarDaysIcon class="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 class="text-lg font-bold text-neutral-900">AgendaPro</h1>
          <p class="text-xs text-neutral-500">Sistema de Agendamento</p>
        </div>
      </div>
      
      <!-- Botão Toggle -->
      <button
        type="button"
        :class="[
          'w-8 h-8 bg-white border border-neutral-200 rounded-lg flex items-center justify-center hover:bg-neutral-50 transition-all',
          isCollapsed ? 'mx-auto' : 'absolute -right-4 top-6'
        ]"
        @click="toggleSidebar"
      >
        <ChevronLeftIcon :class="['w-4 h-4 text-neutral-600 transition-transform', isCollapsed ? 'rotate-180' : '']" />
      </button>
    </div>

    <!-- Menu de Navegação -->
    <nav class="flex-1 p-4 overflow-y-auto">
      <div class="space-y-1">
        <NuxtLink
          to="/"
          :class="['flex items-center gap-3 py-2 text-sm font-medium rounded-lg text-neutral-700 hover:bg-primary-50 hover:text-primary-700 transition-colors', isCollapsed ? 'justify-center px-2' : 'px-3']"
          :title="isCollapsed ? 'Dashboard' : ''"
        >
          <HomeIcon class="w-5 h-5 flex-shrink-0" />
          <span v-if="!isCollapsed">Dashboard</span>
        </NuxtLink>

        <NuxtLink
          to="/especialidades"
          :class="['flex items-center gap-3 py-2 text-sm font-medium rounded-lg text-neutral-700 hover:bg-primary-50 hover:text-primary-700 transition-colors', isCollapsed ? 'justify-center px-2' : 'px-3']"
          :title="isCollapsed ? 'Especialidades' : ''"
        >
          <ClipboardDocumentListIcon class="w-5 h-5 flex-shrink-0" />
          <span v-if="!isCollapsed">Especialidades</span>
        </NuxtLink>

        <NuxtLink
          to="/agendamentos"
          :class="['flex items-center gap-3 py-2 text-sm font-medium rounded-lg text-neutral-700 hover:bg-primary-50 hover:text-primary-700 transition-colors', isCollapsed ? 'justify-center px-2' : 'px-3']"
          :title="isCollapsed ? 'Agendamentos' : ''"
        >
          <CalendarIcon class="w-5 h-5 flex-shrink-0" />
          <span v-if="!isCollapsed">Agendamentos</span>
        </NuxtLink>

        <NuxtLink
          to="/clientes"
          :class="['flex items-center gap-3 py-2 text-sm font-medium rounded-lg text-neutral-700 hover:bg-primary-50 hover:text-primary-700 transition-colors', isCollapsed ? 'justify-center px-2' : 'px-3']"
          :title="isCollapsed ? 'Clientes' : ''"
        >
          <UsersIcon class="w-5 h-5 flex-shrink-0" />
          <span v-if="!isCollapsed">Clientes</span>
        </NuxtLink>

        <NuxtLink
          to="/profissionais"
          :class="['flex items-center gap-3 py-2 text-sm font-medium rounded-lg text-neutral-700 hover:bg-primary-50 hover:text-primary-700 transition-colors', isCollapsed ? 'justify-center px-2' : 'px-3']"
          :title="isCollapsed ? 'Profissionais' : ''"
        >
          <UserIcon class="w-5 h-5 flex-shrink-0" />
          <span v-if="!isCollapsed">Profissionais</span>
        </NuxtLink>

        <ClientOnly>
          <NuxtLink
            v-if="isAdmin"
            to="/admin"
            :class="['flex items-center gap-3 py-2 text-sm font-medium rounded-lg text-neutral-700 hover:bg-primary-50 hover:text-primary-700 transition-colors', isCollapsed ? 'justify-center px-2' : 'px-3']"
            :title="isCollapsed ? 'Administração' : ''"
          >
            <ShieldCheckIcon class="w-5 h-5 flex-shrink-0" />
            <span v-if="!isCollapsed">Administração</span>
          </NuxtLink>
        </ClientOnly>
      </div>
    </nav>

    <!-- Rodapé -->
    <div class="p-4 border-t border-neutral-200">
      <ConfigDropdown :is-collapsed="isCollapsed" />
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  CalendarDaysIcon,
  HomeIcon,
  CalendarIcon,
  UsersIcon,
  ClipboardDocumentListIcon,
  UserIcon,
  ChevronLeftIcon,
  ShieldCheckIcon
} from '@heroicons/vue/24/outline'

const userStore = useUserStore()
const { isAdmin } = storeToRefs(userStore)

const isCollapsed = ref(false)

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}
</script>
