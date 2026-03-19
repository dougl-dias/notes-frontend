import Button from '../components/Button'

function Header() {
  return (
    <header className='w-full border-b border-white/10'>
      <div className='container max-w-screen-xl flex items-center justify-between py-4 mx-auto'>
        <a href='/' className='text-2xl font-semibold'>
          Logo
        </a>
        <div className='flex gap-2'>
          <div className='pr-2 border-r border-white/10'>
            <span className='italic'>Douglas Ribeiro</span>
          </div>

          <div>
            <Button bgColor='primary' size='sm'>
              Sair
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
