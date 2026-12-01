
type label = {
    label: string
    className?: string
    onClick?: () => void
}

export default function Buttons({label, className, onClick}: label){
    return(
        <button className={`h-24 border border-gray-500 bg-gray-300 text-3xl ${className}`} onClick={onClick}>
            {label}
        </button>
    )
}