<script setup lang="ts">
useRevealAnimation()

const services = [
  {
    number: '01',
    title: 'Projeto Arquitetônico Completo',
    description: 'Do conceito à execução, desenvolvemos projetos arquitetônicos residenciais e comerciais, desde construções novas até reformas e ampliações. Atendimento presencial em São Paulo e online para todo o Brasil.',
    includes: [
      'Estudo preliminar e anteprojeto',
      'Projeto arquitetônico detalhado (plantas, cortes, fachadas)',
      'Projeto legal e regularização junto à Prefeitura',
      'Projeto executivo com detalhamentos técnicos',
      'Compatibilização com projetos complementares',
      'Aprovação em órgãos competentes',
    ],
    forWho: 'Quem está construindo do zero, reformando a casa toda ou ampliando o imóvel e precisa de um projeto completo, técnico e legalizado.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80&auto=format&fit=crop',
  },
  {
    number: '02',
    title: 'Design de Interiores',
    description: 'Transformamos ambientes em espaços funcionais, bonitos e com a sua cara. Projeto completo de interiores com atenção aos detalhes que fazem toda a diferença no dia a dia.',
    includes: [
      'Elaboração de plantas e layout otimizado',
      'Maquetes 3D fotorrealistas',
      'Projeto de marcenaria sob medida',
      'Especificação de materiais, revestimentos e acabamentos',
      'Projeto luminotécnico',
      'Memorial descritivo e caderno de compras',
    ],
    forWho: 'Perfeito para quem quer renovar um ou mais ambientes, decorar a casa nova ou dar aquela repaginada com estilo e funcionalidade.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80&auto=format&fit=crop',
  },
  {
    number: '03',
    title: 'Consultoria Arquitetônica',
    description: 'Orientação profissional pontual para tirar dúvidas, definir caminhos e tomar decisões mais assertivas no seu projeto. Atendimento online ou presencial em SP.',
    includes: [
      'Análise do espaço e diagnóstico de possibilidades',
      'Orientação sobre layout e fluxos',
      'Sugestão de materiais e acabamentos',
      'Direcionamento para mão de obra e fornecedores',
      'Relatório com recomendações práticas',
    ],
    forWho: 'Ideal para quem precisa de um norte profissional sem necessariamente contratar o projeto completo. Atendemos online e presencial.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80&auto=format&fit=crop',
  },
  {
    number: '04',
    title: 'Acompanhamento de Obra',
    description: 'Estamos com você do início ao fim, garantindo que o projeto saia do papel exatamente como planejado. Coordenamos equipe, fornecedores e prazos para você ter tranquilidade.',
    includes: [
      'Visitas técnicas periódicas à obra',
      'Gestão de cronograma e orçamento',
      'Coordenação entre fornecedores e mão de obra',
      'Controle de qualidade da execução',
      'Relatórios fotográficos e atualizações constantes',
      'Solução de imprevistos e ajustes de projeto',
    ],
    forWho: 'Para quem quer a segurança de ter uma arquiteta acompanhando cada etapa, evitando erros e garantindo o melhor resultado.',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&q=80&auto=format&fit=crop',
  },
]

const activeIndex = ref(0)
const activeService = computed(() => services[activeIndex.value]!)
</script>

<template>
  <section id="servicos" class="section-padding bg-charcoal overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-12">

      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
        <div>
          <div class="flex items-center gap-4 mb-6 reveal">
            <span class="divider-gold" />
            <span class="font-body text-[0.65rem] tracking-widest3 uppercase text-wood/60">O que oferecemos</span>
          </div>
          <h2
            class="font-display text-ivory leading-tight reveal"
            style="font-size: clamp(2.4rem, 5vw, 3.8rem); font-weight: 300;"
          >
            Serviços de <em class="not-italic font-semibold">arquitetura</em>
          </h2>
        </div>
        <p class="font-body text-wood/60 text-[0.9rem] leading-relaxed max-w-sm reveal">
          Atendimento presencial em São Paulo e online para todo o Brasil. Do projeto à obra, estamos com você em cada etapa.
        </p>
      </div>

      <!-- Tabs -->
      <div class="flex gap-0 border-b border-ivory/10 mb-12 reveal overflow-x-auto">
        <button
          v-for="(service, i) in services"
          :key="service.number"
          class="font-body text-[0.65rem] tracking-widest uppercase py-3 px-6 transition-all duration-300 whitespace-nowrap border-b-2 -mb-px"
          :class="activeIndex === i
            ? 'text-rosewood border-rosewood'
            : 'text-wood/40 border-transparent hover:text-wood/70'"
          @click="activeIndex = i"
        >
          {{ service.number }} · {{ service.title }}
        </button>
      </div>

      <!-- Service Panel -->
      <Transition name="fade-service" mode="out-in">
        <div :key="activeIndex" class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <!-- Content -->
          <div class="order-2 lg:order-1">
            <div class="font-display text-rosewood/30 text-8xl leading-none font-light mb-4">
              {{ activeService.number }}
            </div>
            <h3 class="font-display text-natural text-3xl lg:text-4xl font-light mb-5 leading-tight">
              {{ activeService.title }}
            </h3>
            <p class="font-body text-wood/70 leading-relaxed mb-8 text-[0.9rem]">
              {{ activeService.description }}
            </p>

            <!-- Includes list -->
            <div class="mb-8">
              <div class="font-body text-[0.6rem] tracking-widest3 uppercase text-rosewood/60 mb-4">O que inclui</div>
              <ul class="space-y-2.5">
                <li
                  v-for="item in activeService.includes"
                  :key="item"
                  class="flex items-start gap-3 font-body text-wood/70 text-[0.88rem]"
                >
                  <span class="text-rosewood mt-0.5 text-xs flex-shrink-0">◈</span>
                  {{ item }}
                </li>
              </ul>
            </div>

            <!-- For who -->
            <div class="border-l-2 border-rosewood/40 pl-5">
              <div class="font-body text-[0.6rem] tracking-widest3 uppercase text-rosewood/60 mb-2">Para quem</div>
              <p class="font-body text-wood/60 text-[0.85rem] leading-relaxed">
                {{ activeService.forWho }}
              </p>
            </div>
          </div>

          <!-- Image -->
          <div class="order-1 lg:order-2 img-hover aspect-[4/3] lg:aspect-[3/4] overflow-hidden">
            <img
              :src="activeService.image"
              :alt="activeService.title"
              class="w-full h-full object-cover opacity-80"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.fade-service-enter-active,
.fade-service-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-service-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.fade-service-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
