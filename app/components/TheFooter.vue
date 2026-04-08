<script setup lang="ts">
const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Contato', href: '#contato' },
]

function scrollTo(href: string) {
  if (import.meta.client) {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <footer class="bg-charcoal border-t border-natural/5">
    <!-- Main footer -->
    <div class="max-w-7xl mx-auto px-6 lg:px-12 py-16">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">

        <!-- Brand -->
        <div>
          <div class="mb-6">
            <img src="/logo-mark.png" alt="Studio Bolzoni" class="h-9 w-auto opacity-50" />
          </div>
          <p class="font-body text-wood/50 text-[0.82rem] leading-relaxed max-w-xs">
            Projetos autorais de arquitetura e interiores com aquela "bossa" que a gente ama. Criando espaços que acolhem e inspiram.
          </p>
        </div>

        <!-- Nav Links -->
        <div>
          <div class="font-body text-[0.6rem] tracking-widest3 uppercase text-rosewood/50 mb-5">Navegação</div>
          <nav class="flex flex-col gap-3">
            <a
              v-for="link in navLinks"
              :key="link.href"
              :href="link.href"
              class="font-body text-wood/50 text-[0.82rem] hover:text-wood transition-colors duration-300"
              @click.prevent="scrollTo(link.href)"
            >{{ link.label }}</a>
          </nav>
        </div>

        <!-- Contact -->
        <div>
          <div class="font-body text-[0.6rem] tracking-widest3 uppercase text-rosewood/50 mb-5">Contato</div>
          <div class="space-y-3">
            <a href="https://wa.me/5511999999999" class="flex items-center gap-3 font-body text-wood/50 text-[0.82rem] hover:text-wood transition-colors duration-300">
              <span class="text-rosewood/50 text-xs">✦</span> +55 (11) 99999-9999
            </a>
            <a href="mailto:contato@studiobolzoni.com.br" class="flex items-center gap-3 font-body text-wood/50 text-[0.82rem] hover:text-wood transition-colors duration-300">
              <span class="text-rosewood/50 text-xs">◈</span> contato@studiobolzoni.com.br
            </a>
            <a href="https://instagram.com/pair.interiores" class="flex items-center gap-3 font-body text-wood/50 text-[0.82rem] hover:text-wood transition-colors duration-300">
              <span class="text-rosewood/50 text-xs">◇</span> @studiobolzoni
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-natural/5">
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p class="font-body text-[0.65rem] tracking-wide text-wood/30">
          © {{ new Date().getFullYear() }} Studio Bolzoni. Todos os direitos reservados.
        </p>
        <p class="font-body text-[0.65rem] tracking-wide text-wood/20">
          Nicole Bolzoni — Arquitetura e Interiores
        </p>
      </div>
    </div>
  </footer>
</template>
