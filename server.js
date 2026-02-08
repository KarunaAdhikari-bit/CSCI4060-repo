import { createServer } from 'vite'
import react from '@vitejs/plugin-react'

const server = await createServer({
  plugins: [react()],
  server: {
    middlewareMode: false,
    port: 8000
  }
})

await server.listen(8000)

console.log(`
╔═══════════════════════════════════════════════════╗
║   🎓 EasyGrade Instructor Dashboard - React       ║
║                                                   ║
║   Development Server running at:                  ║
║   http://localhost:8000                           ║
║                                                   ║
║   Press Ctrl+C to stop the server                 ║
╚═══════════════════════════════════════════════════╝
`)
