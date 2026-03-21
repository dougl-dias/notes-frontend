import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Select from '../components/Select'

import { FaSearch } from 'react-icons/fa'

const Filters = () => {
  return (
    <Card className='mb-5'>
      <div className='grid grid-cols-8 gap-3'>
        <div className='col-span-full flex gap-2'>
          <div className='w-full'>
            <Input placeholder='Buscar anotação...' />
          </div>

          <Button icon={<FaSearch />} />
        </div>

        <div className='col-span-3'>
          <Select className='first:text-slate-400'>
            <option value=''>Categoria</option>
            <option value='Trabalho'>Trabalho</option>
            <option value='Estudo'>Estudo</option>
            <option value='Domesticas'>Domesticas</option>
          </Select>
        </div>

        <div className='col-span-2'>
          <Select className='first:text-slate-400'>
            <option value=''>Cor</option>
            <option value=''>Amarelo</option>
            <option value=''>Verde</option>
            <option value=''>Azul</option>
            <option value=''>Rosa</option>
            <option value=''>Roxo</option>
          </Select>
        </div>

        <div className='col-span-2'>
          <Select>
            <option value='asc'>Crescente</option>
            <option value='desc'>Decrescente</option>
          </Select>
        </div>

        <div className='col-span-1'>
          <Select>
            <option value='12'>12</option>
            <option value='18'>18</option>
            <option value='24'>24</option>
            <option value='30'>30</option>
          </Select>
        </div>
      </div>
    </Card>
  )
}

export default Filters
