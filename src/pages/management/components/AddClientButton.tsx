import { Plus } from 'lucide-react'
import { Link } from 'react-router'

const AddClientButton = () => {
  return (
    <Link
      to="/management/clients/new"
      className="flex items-center justify-center gap-2
                 rounded-lg px-4 py-3
                 bg-[var(--gym-primary)]
                 text-[color:var(--gym-primary-foreground)]
                 text-sm font-semibold whitespace-nowrap
                 transition-all duration-200
                 hover:brightness-95"
    >
            <Plus size={18} aria-hidden="true" />
            Agregar cliente
            
    </Link>
  )
}

export default AddClientButton