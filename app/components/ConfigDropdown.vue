<template>
  <div class="relative">
    <button
      type="button"
      :class="['w-full flex items-center gap-3 py-2 text-sm font-medium rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors', isCollapsed ? 'justify-center px-2' : 'px-3']"
      :title="isCollapsed ? 'Configurações' : ''"
      @click="toggleMenu"
    >
      <CogIcon class="w-5 h-5 flex-shrink-0" />
      <span v-if="!isCollapsed">Configurações</span>
      <ChevronUpIcon
        v-if="!isCollapsed"
        :class="['w-4 h-4 ml-auto transition-transform', isOpen ? 'rotate-180' : '']"
      />
    </button>

    <Transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        :class="[
          'absolute mb-2 bg-white rounded-lg shadow-lg border border-neutral-200 py-1 z-50',
          isCollapsed 
            ? 'bottom-0 left-full ml-2 min-w-[200px]' 
            : 'bottom-full left-0 right-0'
        ]"
      >
        <button
          type="button"
          class="w-full flex items-center gap-3 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
          @click="handlePerfil"
        >
          <UserCircleIcon class="w-5 h-5" />
          <span>Perfil</span>
        </button>

        <button
          type="button"
          class="w-full flex items-center gap-3 px-4 py-2 text-sm text-error-600 hover:bg-error-50 transition-colors"
          @click="handleSair"
        >
          <ArrowRightOnRectangleIcon class="w-5 h-5" />
          <span>Sair</span>
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import {
  CogIcon,
  ChevronUpIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/vue/24/outline'

interface Props {
  isCollapsed?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isCollapsed: false
})

const isOpen = ref(false)
const { logout } = useAuth()

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const handlePerfil = () => {
  console.log('Navegar para perfil')
  isOpen.value = false
}

const handleSair = async () => {
  try {
    await logout()
    isOpen.value = false
  } catch (error) {
    console.error('Erro ao sair:', error)
  }
}

if (process.client) {
  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as HTMLElement
    if (!target.closest('.relative')) {
      isOpen.value = false
    }
  }

  watch(isOpen, (newValue) => {
    if (newValue) {
      document.addEventListener('click', handleClickOutside)
    } else {
      document.removeEventListener('click', handleClickOutside)
    }
  })

  onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
  })
}
</script>
