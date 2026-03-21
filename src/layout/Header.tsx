import Button from '../components/Button'

import { FaBars } from 'react-icons/fa6'
import { MdLogout } from 'react-icons/md'

const Header = () => {
  return (
    <header className='w-full border-b border-white/10'>
      <div className='container flex items-center justify-between py-4 mx-auto'>
        <Button bgColor='transparent' isSquare={true} icon={<FaBars />} />

        <div className='flex items-center gap-2'>
          <div className='pr-2 border-r border-white/10'>
            <span className='italic'>Douglas Ribeiro</span>
          </div>

          <div>
            <Button
              className='text-xl'
              bgColor='transparent'
              isSquare={true}
              icon={<MdLogout />}
              title='Finalizar sessão'
            />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
