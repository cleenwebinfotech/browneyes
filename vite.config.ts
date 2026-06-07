import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        about: 'about.html',
        services: 'services.html',
        testimonials: 'testimonials.html',
        contact: 'contact.html',
        book: 'book.html'
      }
    }
  }
});
