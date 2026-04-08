<script setup lang="ts">
useRevealAnimation()

function scrollToContact() {
  if (import.meta.client) {
    document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })
  }
}

const projects = [
  {
    id: 'marajoara',
    title: 'Apartamento Marajoara',
    location: 'São Paulo, SP',
    category: 'Residencial',
    description: 'Transformação completa de banheiro com marcenaria sob medida, revestimentos novos e iluminação planejada.',
    images: [
      {
        label: 'Antes',
        src: '/marajoara/Captura de tela 2026-04-08 131748.png',
      },
      {
        label: 'Projeto',
        src: '/marajoara/Captura de tela 2026-04-08 131809.png',
      },
      {
        label: 'Final',
        src: '/marajoara/Captura de tela 2026-04-08 131840.png',
      },
    ],
  },
  {
    id: 'agua',
    title: 'Casa Água',
    location: 'São Paulo, SP',
    category: 'Home Office',
    description: 'Projeto completo de escritório home office com marcenaria planejada, revestimentos e layout funcional.',
    images: [
      {
        label: 'Antes',
        src: '/agua/Captura de tela 2026-04-08 133500.png',
      },
      {
        label: 'Antes 2',
        src: '/agua/Captura de tela 2026-04-08 133519.png',
      },
      {
        label: 'Projeto',
        src: '/agua/Captura de tela 2026-04-08 133543.png',
      },
      {
        label: 'Projeto 2',
        src: '/agua/Captura de tela 2026-04-08 133605.png',
      },
    ],
  },
]

const activeProjectIndex = ref(0)
const activeImageIndex = ref(0)

const activeProject = computed(() => projects[activeProjectIndex.value]!)
const activeImage = computed(() => activeProject.value.images[activeImageIndex.value]!)

function nextImage() {
  if (activeImageIndex.value < activeProject.value.images.length - 1) {
    activeImageIndex.value++
  } else if (activeProjectIndex.value < projects.length - 1) {
    activeProjectIndex.value++
    activeImageIndex.value = 0
  }
}

function prevImage() {
  if (activeImageIndex.value > 0) {
    activeImageIndex.value--
  } else if (activeProjectIndex.value > 0) {
    activeProjectIndex.value--
    activeImageIndex.value = projects[activeProjectIndex.value].images.length - 1
  }
}

function selectProject(index: number) {
  activeProjectIndex.value = index
  activeImageIndex.value = 0
}

function selectImage(index: number) {
  activeImageIndex.value = index
}
</script>

<template>
  <section id="portfolio" class="section-padding bg-natural overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-12">

      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
        <div>
          <div class="flex items-center gap-4 mb-6 reveal">
            <span class="divider-gold" />
            <span class="font-body text-[0.65rem] tracking-widest3 uppercase text-stone">Transformações</span>
          </div>
          <h2
            class="font-display text-charcoal leading-tight reveal"
            style="font-size: clamp(2.4rem, 5vw, 3.8rem); font-weight: 300;"
          >
            Antes <span class="text-rosewood">&</span> <em class="not-italic font-semibold">Depois</em>
          </h2>
        </div>
        <p class="font-body text-graphite/70 text-[0.9rem] leading-relaxed max-w-md reveal">
          Projetos reais que mostram a transformação completa dos espaços. Veja o potencial que seu imóvel pode ter.
        </p>
      </div>

      <!-- Project Tabs -->
      <div class="flex gap-4 mb-8 reveal overflow-x-auto pb-2">
        <button
          v-for="(project, i) in projects"
          :key="project.id"
          class="font-body text-[0.7rem] tracking-widest uppercase px-6 py-3 border-2 transition-all duration-300 whitespace-nowrap"
          :class="activeProjectIndex === i
            ? 'bg-rosewood text-natural border-rosewood'
            : 'bg-transparent text-graphite border-stone/30 hover:border-rosewood/50'"
          @click="selectProject(i)"
        >
          {{ project.title }}
        </button>
      </div>

      <!-- Main Before/After Display -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        <!-- Left: Image Display -->
        <div class="lg:col-span-8 reveal">
          <Transition name="fade-image" mode="out-in">
            <div :key="`${activeProjectIndex}-${activeImageIndex}`" class="relative">
              <!-- Stage Buttons (Antes, Projeto, Final) -->
              <div class="absolute top-4 right-4 z-20 flex gap-2">
                <button
                  v-for="(image, i) in activeProject.images"
                  :key="i"
                  class="px-4 py-2 text-xs font-body tracking-wider uppercase transition-all duration-300"
                  :class="i === activeImageIndex 
                    ? 'bg-rosewood text-natural' 
                    : 'bg-natural/90 text-charcoal hover:bg-natural'"
                  @click="selectImage(i)"
                >
                  {{ image.label }}
                </button>
              </div>

              <!-- Image Container -->
              <div class="relative aspect-[4/3] overflow-hidden bg-limestone">
                <Transition name="fade-slide" mode="out-in">
                  <img
                    :key="activeImage.src"
                    :src="activeImage.src"
                    :alt="`${activeProject.title} - ${activeImage.label}`"
                    class="w-full h-full object-cover"
                  />
                </Transition>

                <!-- Label Badge -->
                <div class="absolute bottom-4 left-4 bg-charcoal/80 backdrop-blur-sm px-4 py-2">
                  <span class="font-body text-natural text-xs tracking-widest uppercase">
                    {{ activeImage.label }}
                  </span>
                </div>
              </div>

              <!-- Navigation Arrows -->
              <div class="flex items-center justify-between mt-6">
                <button
                  class="w-10 h-10 border border-stone/30 flex items-center justify-center text-graphite hover:border-rosewood hover:text-rosewood transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                  :disabled="activeProjectIndex === 0 && activeImageIndex === 0"
                  @click="prevImage"
                  aria-label="Imagem anterior"
                >
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M13 7H1M6 2L1 7l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>

                <div class="text-center">
                  <div class="font-body text-[0.65rem] tracking-widest uppercase text-stone mb-1">
                    {{ activeProject.title }}
                  </div>
                  <div class="flex gap-1.5 justify-center">
                    <span
                      v-for="(image, i) in activeProject.images"
                      :key="i"
                      class="h-1 rounded-full transition-all duration-300"
                      :class="i === activeImageIndex ? 'w-8 bg-rosewood' : 'w-1 bg-stone/30'"
                    />
                  </div>
                </div>

                <button
                  class="w-10 h-10 border border-stone/30 flex items-center justify-center text-graphite hover:border-rosewood hover:text-rosewood transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                  :disabled="activeProjectIndex === projects.length - 1 && activeImageIndex === activeProject.images.length - 1"
                  @click="nextImage"
                  aria-label="Próxima imagem"
                >
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </Transition>
        </div>

        <!-- Right: Project Info -->
        <div class="lg:col-span-4 reveal">
          <Transition name="fade-content" mode="out-in">
            <div :key="activeProjectIndex" class="lg:sticky lg:top-32">
              <div class="font-body text-[0.6rem] tracking-widest3 uppercase text-rosewood mb-4">
                {{ activeProject.category }}
              </div>
              
              <h3 class="font-display text-charcoal text-3xl font-light mb-3 leading-tight">
                {{ activeProject.title }}
              </h3>
              
              <div class="flex items-center gap-2 text-stone text-sm mb-6">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span class="font-body text-[0.85rem]">{{ activeProject.location }}</span>
              </div>

              <p class="font-body text-graphite/70 leading-relaxed text-[0.95rem] mb-8">
                {{ activeProject.description }}
              </p>

              <a
                href="#contato"
                class="btn-primary w-full justify-center"
                @click.prevent="scrollToContact()"
              >
                Quero meu projeto
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-image-enter-active,
.fade-image-leave-active {
  transition: opacity 0.4s ease;
}
.fade-image-enter-from,
.fade-image-leave-to {
  opacity: 0;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

.fade-content-enter-active,
.fade-content-leave-active {
  transition: opacity 0.3s ease;
}
.fade-content-enter-from,
.fade-content-leave-to {
  opacity: 0;
}
</style>
