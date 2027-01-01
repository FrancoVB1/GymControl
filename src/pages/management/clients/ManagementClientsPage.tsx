import { useState } from 'react'
import { Search } from 'lucide-react'

import AddClientButton from '../components/AddClientButton'
import ClientsTable from './components/ClientsTable'
import Input from '../../../components/ui/Input/Input'

import { clients } from './data/clientData'



const ManagementClientsPage = () => {

  const [search, setSearch] = useState('')

  const normalizedSearch = search.trim().toLowerCase()

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(normalizedSearch) ||
    client.email.toLowerCase().includes(normalizedSearch)
  )

  return (
    <div className="flex flex-col gap-6 min-w-0">

      {/* Cabecera de la página */}
      <div className="flex flex-col sm:flex-row
                      sm:items-center sm:justify-between gap-4">

        <div>
          <h1 className="text-lg lg:text-[28px] font-bold text-black">
            Clientes
          </h1>

          <p className="text-xs lg:text-base text-[#787878] mt-2">
            {clients.length} de {clients.length} miembros mostrados
          </p>
        </div>

        <AddClientButton />

      </div>

       {/* Contenedor del listado de clientes */}
      <section className="bg-white border border-[#E5E0D8] rounded-xl shadow-sm min-w-0 overflow-hidden">

        {/* Buscador */}
        <div className="p-5 border-b border-[#E5E0D8]">

          <div className="w-full sm:max-w-[340px]">

            <Input
              variant="default"
              type="search"
              aria-label="Buscar clientes"
              placeholder="Buscar por nombre o correo..."
              value={search}
              onChange={event => setSearch(event.target.value)}
              startAdornment={<Search size={18} aria-hidden="true" />}
            />

          </div>

        </div>

        {/* Tabla de clientes */}
        <ClientsTable clients={filteredClients} />

      </section>

    </div>
  )
}

export default ManagementClientsPage