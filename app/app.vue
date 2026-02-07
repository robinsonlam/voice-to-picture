<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
    <div class="container mx-auto px-4 py-8">
      <header class="text-center mb-8">
        <h1 class="text-5xl font-bold text-purple-600 mb-2">🎨 Voice to Picture</h1>
        <p class="text-lg text-gray-600">Speak and discover amazing images!</p>
      </header>

      <div class="max-w-2xl mx-auto mb-8">
        <div class="bg-white rounded-2xl shadow-xl p-6">
          <div class="flex flex-col items-center gap-4">
            <button
              @click="toggleVoiceRecognition"
              :class="[
                'w-32 h-32 rounded-full flex items-center justify-center text-6xl transition-all transform',
                isListening 
                  ? 'bg-red-500 hover:bg-red-600 scale-110 animate-pulse' 
                  : 'bg-purple-500 hover:bg-purple-600 hover:scale-105'
              ]"
              :disabled="!isBrowserSupported"
            >
              {{ isListening ? '🔴' : '🎤' }}
            </button>
            
            <div class="text-center">
              <p v-if="!isBrowserSupported" class="text-red-600 font-medium">
                Voice recognition not supported in this browser
              </p>
              <p v-else-if="isListening" class="text-red-600 font-medium text-lg">
                Listening... Speak now!
              </p>
              <p v-else class="text-gray-600">
                Click the microphone to start
              </p>
            </div>

            <div v-if="searchQuery" class="w-full">
              <div class="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                <p class="text-sm text-gray-600 mb-1">You said:</p>
                <p class="text-xl font-semibold text-purple-700">{{ searchQuery }}</p>
              </div>
            </div>

            <div v-if="error" class="w-full">
              <div class="bg-red-50 rounded-lg p-4 border-2 border-red-200">
                <p class="text-red-600">{{ error }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="loading" class="text-center">
        <div class="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
        <p class="mt-4 text-gray-600 text-lg">Searching for images...</p>
      </div>

      <div v-if="images.length > 0" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div 
          v-for="(image, index) in images" 
          :key="index"
          class="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105 hover:shadow-2xl"
        >
          <img 
            :src="image.urls.small" 
            :alt="image.alt_description || `Image of ${searchQuery}`"
            class="w-full h-64 object-cover"
          />
          <div class="p-3">
            <p class="text-sm text-gray-600 truncate">{{ image.alt_description || 'Image' }}</p>
            <p class="text-xs text-gray-400 mt-1">by {{ image.user.name }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface UnsplashImage {
  id: string
  urls: {
    small: string
    regular: string
  }
  alt_description: string | null
  user: {
    name: string
  }
}

const config = useRuntimeConfig()
const isListening = ref(false)
const searchQuery = ref('')
const images = ref<UnsplashImage[]>([])
const loading = ref(false)
const error = ref('')
const isBrowserSupported = ref(false)

let recognition: any = null

onMounted(() => {
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    isBrowserSupported.value = true
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      searchQuery.value = transcript
      isListening.value = false
      searchImages(transcript)
    }

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error)
      error.value = `Voice recognition error: ${event.error}`
      isListening.value = false
    }

    recognition.onend = () => {
      isListening.value = false
    }
  }
})

const toggleVoiceRecognition = () => {
  if (!recognition) return
  
  if (isListening.value) {
    recognition.stop()
    isListening.value = false
  } else {
    error.value = ''
    recognition.start()
    isListening.value = true
  }
}

const searchImages = async (query: string) => {
  if (!query.trim()) return
  
  if (!config.public.unsplashAccessKey) {
    error.value = 'Unsplash API key not configured. Please set NUXT_PUBLIC_UNSPLASH_ACCESS_KEY environment variable.'
    return
  }
  
  loading.value = true
  error.value = ''
  images.value = []

  try {
    const safeQuery = encodeURIComponent(query)
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${safeQuery}&per_page=20&content_filter=high&client_id=${config.public.unsplashAccessKey}`
    )

    if (!response.ok) {
      throw new Error('Failed to fetch images')
    }

    const data = await response.json()
    images.value = data.results || []

    if (images.value.length === 0) {
      error.value = 'No images found. Try a different search!'
    }
  } catch (err: any) {
    error.value = err.message || 'Failed to search images'
    console.error('Error fetching images:', err)
  } finally {
    loading.value = false
  }
}
</script>
