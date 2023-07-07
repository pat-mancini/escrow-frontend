function getShortName(full_name = '') {
    return `${full_name.slice(-4)}`.toUpperCase()
}

export default function Avatar({ children, color = 'rgb(59 130 246)' }) {
    return (
        <div className='bg-blue-500 w-[45px] h-[45px] flex items-center justify-center rounded-xl' style={{ backgroundColor: color }}>
            <span className='font-bold text-sm text-white'>{getShortName(children)}</span>
        </div>
    )
}