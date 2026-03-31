import { Outlet, Link } from 'react-router-dom'
import { Car, User } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="flex items-center gap-2 text-indigo-600 transition-opacity hover:opacity-90"
            >
              <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                <Car className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-lg hidden sm:block text-slate-900 tracking-tight">
                LeadMaster<span className="text-indigo-600">Auto</span>
              </span>
            </Link>

            <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
              <Link
                to="/"
                className="text-indigo-600 border-b-2 border-indigo-600 py-5 transition-colors"
              >
                Dashboard
              </Link>
              <span
                className="py-5 cursor-not-allowed opacity-50 hover:opacity-100 transition-opacity"
                title="Em breve"
              >
                Relatórios
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Avatar className="h-9 w-9 border border-slate-200 shadow-sm cursor-pointer hover:ring-2 hover:ring-indigo-100 hover:ring-offset-2 transition-all">
              <AvatarImage
                src="https://img.usecurling.com/ppl/thumbnail?gender=male&seed=3"
                alt="Usuário"
              />
              <AvatarFallback className="bg-slate-100 text-slate-600">
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} LeadMaster Auto. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
