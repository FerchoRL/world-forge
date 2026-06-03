import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { CharacterForm } from '@/features/character/components/CharacterForm'

import { Button } from '@/components/ui/button'

export function CharacterCreatePage() {
  const navigate = useNavigate()

  return (
    <div data-testid="character-create-page" className="space-y-6 p-8">
      <div className="flex items-center gap-4">
        <Link to="/characters">
          <Button data-testid="character-create-back-button" variant="ghost" size="sm" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Characters
          </Button>
        </Link>
      </div>

      <div>
        <h1 className="mb-2 text-3xl">Create Character</h1>
        <p className="text-zinc-600">Define a new character and its conceptual core</p>
      </div>

      <CharacterForm mode="create" onCancel={() => navigate('/characters')} />
    </div>
  )
}