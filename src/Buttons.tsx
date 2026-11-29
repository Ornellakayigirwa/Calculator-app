
type label = {
    label: string
    className?: string
}

export default function Buttons({label, className}: label){
    return(
        <button className={`h-24 border border-gray-500 bg-gray-300 text-3xl ${className}`}>
            {label}
        </button>
    )
}