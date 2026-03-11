<template>
  <div class="min-h-screen bg-gradient-to-b from-cream via-beige to-brown-50 flex flex-col">
    <Navbar />
    <section class="max-w-4xl mx-auto py-12 px-4 flex-1">
      <h1 class="text-4xl md:text-5xl font-bold text-brown-900 mb-12">Modest Diaries Blog</h1>
      <div class="grid md:grid-cols-3 gap-8">
        <ArticleCard 
          title="My Journey to Wearing Hijab" 
          summary="A personal reflection on embracing hijab and the transformation it brought to my life, faith, and confidence."
          @open-modal="openFirstArticleModal"
        />
        <ArticleCard 
          title="Hijab and Confidence" 
          summary="Explore how hijab can empower women, boost self-esteem, and foster a sense of pride and identity."
          @open-modal="openSecondArticleModal"
        />
        <ArticleCard 
          title="The Beauty of Modesty" 
          summary="A deep dive into the spiritual and social benefits of living modestly in today's world."
          @open-modal="openThirdArticleModal"
        />
      </div>
    </section>
    <ArticleModal :isOpen="showModal" title="My Journey to Wearing Hijab" :content="articleContent" @close="closeModal" />
    <ArticleModal :isOpen="showSecondModal" title="Hijab and Confidence" :content="secondArticleContent" @close="closeSecondModal" />
    <ArticleModal :isOpen="showThirdModal" title="The Beauty of Modesty" :content="thirdArticleContent" @close="closeThirdModal" />
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import ArticleCard from '../components/ArticleCard.vue'
import ArticleModal from '../components/ArticleModal.vue'

const showModal = ref(false)
const showSecondModal = ref(false)
const showThirdModal = ref(false)

const articleContent = `Wearing the hijab was not just a decision I made overnight it was a journey of self reflection, faith, and personal growth. Like many meaningful choices in life, it came with moments of uncertainty, curiosity, and deep thought about what it truly meant for me.

At first, my understanding of the hijab was mostly based on what I saw around me. I admired women who wore it with confidence and grace, but I often wondered if I was ready for such a commitment. The hijab represents more than just a piece of cloth; it is a symbol of modesty, devotion, and identity. Accepting that meaning required me to reflect on my relationship with my faith and the values I wanted to carry in my daily life.

As I learned more about its significance, my perspective slowly changed. The hijab began to feel less like a restriction and more like a form of empowerment. It reminded me that my worth is not defined by appearance but by character, faith, and the way I treat others. Choosing to wear it became a personal declaration of who I am and what I stand for.

The first day I stepped out wearing my hijab was filled with mixed emotions. I felt nervous about how people might react, but at the same time, I felt a deep sense of peace and pride. It was a moment of courage one that marked the beginning of a new chapter in my life.

Over time, the hijab became a natural part of who I am. It strengthened my connection to my faith and gave me a sense of confidence that I had never experienced before. It taught me that true confidence comes from embracing your beliefs and being comfortable with your identity.

Of course, the journey has not always been easy. There are days when challenges arise, and questions come from people who may not fully understand the choice. But each challenge has also been an opportunity to grow, to explain my beliefs, and to stand firm in my decision.

Looking back, choosing to wear the hijab was one of the most meaningful decisions I have ever made. It has shaped my perspective on life, strengthened my faith, and helped me embrace a deeper sense of self respect and confidence.

For me, the hijab is not just something I wear it is a reminder of my values, my faith, and my personal journey toward becoming the best version of myself.`

const secondArticleContent = `For many women, the hijab is far more than a piece of clothing it is a powerful symbol of faith, identity, and personal strength. While some people may see it simply as a religious obligation, those who wear it often experience a deeper sense of empowerment and confidence that comes from embracing their beliefs and values.

One of the most powerful aspects of wearing the hijab is the sense of self-respect it encourages. The hijab shifts the focus away from physical appearance and toward character, intelligence, and personality. This can be incredibly empowering because it reminds women that their worth is not defined by societal beauty standards but by their actions, values, and contributions to the world.

Wearing the hijab can also build confidence by helping women feel secure in their identity. In a world where trends and expectations are constantly changing, the hijab provides a strong sense of stability and purpose. It allows women to express their faith openly and proudly, reinforcing a personal connection to their beliefs and culture.

For many women, the hijab becomes a daily reminder of dignity and self-discipline. Choosing to wear it often requires courage, especially in environments where it may not be widely understood. However, overcoming these challenges can strengthen confidence and resilience. Each day becomes an opportunity to stand firmly in one's values and to represent them with grace.

The hijab can also foster a strong sense of community and belonging. Women who wear it often feel connected to a larger global community that shares similar beliefs and experiences. This connection can inspire pride and a feeling of unity that further strengthens personal confidence.

Importantly, confidence in the hijab is not about perfection it is about authenticity. Every woman's journey is unique, and confidence grows as she becomes comfortable with her identity and choices. For many, the hijab becomes a source of pride, reminding them of their strength, faith, and individuality.

Ultimately, the hijab can be a powerful expression of empowerment. It allows women to define themselves on their own terms, embrace their faith, and walk through the world with confidence and dignity.`

const thirdArticleContent = `In a world where attention is often placed on appearance, trends, and external validation, modesty offers a refreshing and meaningful alternative. Modesty is not simply about the way a person dresses it is a mindset and a way of life that reflects humility, self respect, and awareness of one's values. For many people, living modestly creates a deeper connection with their faith, their character, and the people around them.

From a spiritual perspective, modesty encourages individuals to focus on inner growth rather than outward display. It reminds us that true beauty lies in kindness, sincerity, and good character. By practicing modesty in our actions, speech, and appearance, we develop a stronger sense of discipline and mindfulness. It becomes a daily reminder to stay grounded in our beliefs and to prioritize what truly matters in life.

Modesty can also bring a sense of peace and confidence. When people are not constantly trying to meet unrealistic social standards, they are able to appreciate themselves for who they truly are. This shift in perspective can lead to greater self-acceptance and emotional well-being. Instead of seeking approval from others, modesty encourages individuals to feel comfortable in their own identity and values.

Socially, modesty helps build healthier and more respectful interactions. When modesty is practiced, it promotes an environment where people are valued for their personality, ideas, and character rather than just their physical appearance. This can create stronger, more meaningful relationships based on respect and understanding.

Living modestly in today's fast-paced and highly visual world can sometimes feel challenging. Social media and modern culture often emphasize glamour, luxury, and constant attention. However, choosing modesty in such an environment can be empowering. It becomes a personal statement of independence an affirmation that one's worth and identity are not defined by societal pressures.

Ultimately, the beauty of modesty lies in its balance. It allows individuals to live with dignity, purpose, and self awareness while staying true to their beliefs and values. Modesty reminds us that genuine beauty shines from within, reflected through compassion, integrity, and the way we treat others.`

const openFirstArticleModal = () => {
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const openSecondArticleModal = () => {
  showSecondModal.value = true
}

const closeSecondModal = () => {
  showSecondModal.value = false
}

const openThirdArticleModal = () => {
  showThirdModal.value = true
}

const closeThirdModal = () => {
  showThirdModal.value = false
}
</script>
