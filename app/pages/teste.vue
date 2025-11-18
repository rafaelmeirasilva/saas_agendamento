<template>
  <div id="test-page" class="min-h-screen bg-neutral-50 p-8">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-4xl font-bold text-neutral-900 mb-8">Página de Teste - Componentes Base</h1>
      
      <!-- BaseButton Tests -->
      <section class="bg-white rounded-xl shadow p-8 mb-8">
        <h2 class="text-2xl font-semibold text-neutral-800 mb-6">BaseButton</h2>
        
        <div class="space-y-6">
          <!-- Variants -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Variantes</h3>
            <div class="flex flex-wrap gap-3">
              <BaseButton variant="primary">Primary</BaseButton>
              <BaseButton variant="secondary">Secondary</BaseButton>
              <BaseButton variant="outline">Outline</BaseButton>
              <BaseButton variant="ghost">Ghost</BaseButton>
              <BaseButton variant="danger">Danger</BaseButton>
            </div>
          </div>
          
          <!-- Sizes -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Tamanhos</h3>
            <div class="flex flex-wrap items-center gap-3">
              <BaseButton size="sm">Small</BaseButton>
              <BaseButton size="md">Medium</BaseButton>
              <BaseButton size="lg">Large</BaseButton>
            </div>
          </div>
          
          <!-- States -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Estados</h3>
            <div class="flex flex-wrap gap-3">
              <BaseButton>Normal</BaseButton>
              <BaseButton disabled>Disabled</BaseButton>
            </div>
          </div>
          
          <!-- Full Width -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Full Width</h3>
            <BaseButton full-width>Botão de Largura Total</BaseButton>
          </div>
        </div>
      </section>
      
      <!-- BaseInput Tests -->
      <section class="bg-white rounded-xl shadow p-8">
        <h2 class="text-2xl font-semibold text-neutral-800 mb-6">BaseInput</h2>
        
        <div class="space-y-6">
          <!-- Basic Input -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Input Básico</h3>
            <BaseInput
              v-model="inputText"
              label="Nome"
              placeholder="Digite seu nome"
            />
          </div>
          
          <!-- With Hint -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Com Dica</h3>
            <BaseInput
              v-model="inputEmail"
              type="email"
              label="E-mail"
              placeholder="seu@email.com"
              hint="Usaremos este e-mail para notificações"
            />
          </div>
          
          <!-- With Error -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Com Erro</h3>
            <BaseInput
              v-model="inputError"
              label="Senha"
              type="password"
              placeholder="Digite sua senha"
              error="A senha deve ter pelo menos 8 caracteres"
            />
          </div>
          
          <!-- Required -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Campo Obrigatório</h3>
            <BaseInput
              v-model="inputRequired"
              label="CPF"
              placeholder="000.000.000-00"
              required
            />
          </div>
          
          <!-- Sizes -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Tamanhos</h3>
            <div class="space-y-3">
              <BaseInput
                v-model="inputSm"
                label="Small"
                size="sm"
                placeholder="Tamanho pequeno"
              />
              <BaseInput
                v-model="inputMd"
                label="Medium"
                size="md"
                placeholder="Tamanho médio"
              />
              <BaseInput
                v-model="inputLg"
                label="Large"
                size="lg"
                placeholder="Tamanho grande"
              />
            </div>
          </div>
          
          <!-- Different Types -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Tipos Diferentes</h3>
            <div class="grid md:grid-cols-2 gap-4">
              <BaseInput
                v-model="inputDate"
                type="date"
                label="Data"
              />
              <BaseInput
                v-model="inputTime"
                type="time"
                label="Horário"
              />
              <BaseInput
                v-model="inputNumber"
                type="number"
                label="Número"
                placeholder="0"
              />
              <BaseInput
                v-model="inputTel"
                type="tel"
                label="Telefone"
                placeholder="(00) 00000-0000"
              />
            </div>
          </div>
          
          <!-- Disabled & Readonly -->
          <div>
            <h3 class="text-lg font-medium text-neutral-700 mb-3">Estados Especiais</h3>
            <div class="space-y-3">
              <BaseInput
                v-model="inputDisabled"
                label="Desabilitado"
                disabled
              />
              <BaseInput
                v-model="inputReadonly"
                label="Somente Leitura"
                readonly
              />
            </div>
          </div>
        </div>
      </section>
      
      <!-- Values Display -->
      <section class="bg-white rounded-xl shadow p-8 mt-8">
        <h2 class="text-2xl font-semibold text-neutral-800 mb-4">Valores dos Inputs</h2>
        <div class="bg-neutral-100 rounded p-4 font-mono text-sm">
          <p><strong>inputText:</strong> {{ inputText || '(vazio)' }}</p>
          <p><strong>inputEmail:</strong> {{ inputEmail || '(vazio)' }}</p>
          <p><strong>inputError:</strong> {{ inputError || '(vazio)' }}</p>
          <p><strong>inputRequired:</strong> {{ inputRequired || '(vazio)' }}</p>
          <p><strong>inputDate:</strong> {{ inputDate || '(vazio)' }}</p>
          <p><strong>inputTime:</strong> {{ inputTime || '(vazio)' }}</p>
          <p><strong>inputNumber:</strong> {{ inputNumber || '(vazio)' }}</p>
          <p><strong>inputTel:</strong> {{ inputTel || '(vazio)' }}</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const inputText = ref('')
const inputEmail = ref('')
const inputError = ref('')
const inputRequired = ref('')
const inputSm = ref('')
const inputMd = ref('')
const inputLg = ref('')
const inputDate = ref('')
const inputTime = ref('')
const inputNumber = ref('')
const inputTel = ref('')
const inputDisabled = ref('Este campo está desabilitado')
const inputReadonly = ref('Este campo é somente leitura')

definePageMeta({
  layout: 'default'
})
</script>
