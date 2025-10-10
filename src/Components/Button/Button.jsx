const Button = ({texto})=>{
    return(
        <button type="submit" className="focus:outline-none focus:border-2 focus:border-[#008080] focus:bg-[#0080803a] transition-transform hover:scale-110 cursor-pointer rounded px-2 py-1 md:px-3 md:py-2 md:text-2xl border border-[#008080] text-[#008080]">
            {texto}
        </button>
    )
}
export default Button